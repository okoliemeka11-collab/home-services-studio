import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PROSPECTS_CSV = path.join(ROOT, "ops", "prospects.csv");

const EASTERN_STATES = new Set([
  "CT", "DE", "FL", "GA", "IN", "KY", "MA", "MD", "ME", "MI", "NC", "NH", "NJ",
  "NY", "OH", "PA", "RI", "SC", "TN", "VA", "VT", "WV",
]);

const BANNED_AI_PATTERNS = [
  /—/, // em dash hard ban in cold outreach
  /--/, // double hyphen stand-in for em dash
  /\bno charge to look\b/i,
  /\bzero risk\b/i,
  /\$0 upfront\b/i,
  /\bjust floating\b/i,
  /\bassuming .+ isn't a priority\b/i,
  /\bhuge respect\b/i,
  /\bbespoke\b/i,
  /\bdigital flagship\b/i,
  /\beditorial authority\b/i,
  /\bcreative partnership\b/i,
  /\bstreamline\b/i,
  /\boptimize\b/i,
  /\bleverage\b/i,
  /\belevate\b/i,
  /\bseamless\b/i,
  /\bgame-changer\b/i,
  /\bdelve\b/i,
  /\bstands as a testament\b/i,
];

const DEV_JARGON_PATTERNS = [
  /\b390x844\b/i,
  /\b\d+px\b/i,
  /\by=\d+/i,
  /\bviewport\b/i,
  /\bH1\b/,
  /\bCTAs?\b/i,
  /\btel:/i,
  /\bCORS\b/,
  /\battachShadow\b/i,
  /\bmixed-content\b/i,
  /\bReact error #\d+\b/i,
  /\bHTTP\s*500\b/i,
  /\bJS syntax error\b/i,
  /\bDivi\b/i,
];

const DANGLING_END_RE =
  /(?:,\s*form|\b(?:onto|over|under|covers|cover|with|and|or|the|a|an|to|of|in|on|at|is|are|pushes|clips|crops|hides|blocks|shows|cuts))\s*[.,;:]?$/i;

const NON_NAME_WORDS = new Set([
  "licensed",
  "family",
  "master",
  "roofing",
  "plumbing",
  "hvac",
  "team",
  "veteran",
  "local",
  "owners",
  "owner",
  "north",
  "south",
  "east",
  "west",
  "central",
  "greater",
  "serving",
  "since",
  "home",
  "contact",
  "high",
  "medium",
]);

export function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const t = argv[i];
    if (!t.startsWith("--")) continue;
    const k = t.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) args[k] = true;
    else {
      args[k] = next;
      i += 1;
    }
  }
  return args;
}

export function parseCsv(raw) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const text = raw.replace(/^\uFEFF/, "");

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field.replace(/\r$/, ""));
      if (row.some((c) => c.trim().length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.replace(/\r$/, ""));
    if (row.some((c) => c.trim().length > 0)) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((vals) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = (vals[idx] ?? "").trim();
    });
    return obj;
  });
}

export function csvEscape(val) {
  const s = String(val ?? "");
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function rootDomain(urlStr) {
  try {
    return new URL(urlStr).hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return String(urlStr || "").toLowerCase();
  }
}

export function inferFirstName(notes, company = "") {
  const n = String(notes || "");
  // Match singular or plural owner tags: "Owner Joe", "Owners Chris & Jessica", "Co-Owner Brennan", "CEO Silvestre", "contact Maclain"
  const m = n.match(
    /\b(?:Co-Owners?|Owners?|Founders?|Presidents?|CEOs?|Master Plumber|contact)\s+([A-Z][a-z]{2,15})\b/
  );
  if (m && m[1] && !NON_NAME_WORDS.has(m[1].toLowerCase())) {
    return m[1];
  }
  // Catch standalone name prefix in notes like "Bobby Oakes; 25+ years" or "Reichert family"
  const leadName = n.match(/^([A-Z][a-z]{2,12})\s+[A-Z][a-z]{2,16}\b/);
  if (leadName && leadName[1] && !NON_NAME_WORDS.has(leadName[1].toLowerCase())) {
    if (!/family|serving|operating|since|central|east|west|north|south|tampa|dallas|austin|orlando|raleigh|charlotte/i.test(leadName[1])) {
      return leadName[1];
    }
  }
  // Catch explicit possessive/company owner name like "Don Wood" only? Safer: return "" so greeting becomes "Hi there," / "Hey there,"
  void company;
  return "";
}

export function cleanCompany(company) {
  return String(company || "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/,?\s+(LLC|Inc\.?|Co\.?|Company)$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function formatGreeting(prefix, firstName, isGatekeeper = false) {
  if (firstName) return `${prefix} ${firstName},`;
  if (isGatekeeper) return `${prefix} there,`;
  return `${prefix} there,`;
}

export function cleanNaturalBug(mobileFlaw) {
  const raw = String(mobileFlaw || "").trim();
  if (!raw) return "the mobile layout shifts around on a phone screen";

  // High-priority exact plain-English rewrites for known crash/jargon flaws
  if (/HTTP\s*500|WordPress critical error/i.test(raw)) {
    return "your site shows a broken error page instead of your phone number and services";
  }
  if (/blank grey gradient.*React error|React error #418/i.test(raw)) {
    return "the top of your mobile page loads as a blank box instead of your headline";
  }
  if (/custom fonts fail CORS/i.test(raw)) {
    return "your hero text is hard to read and the Google Map on your contact page looks broken";
  }
  if (/attachShadow|mixed-content|mytemp\.website/i.test(raw)) {
    return "a dark box covers the top headline and button on phones";
  }
  if (/dimmed in low-contrast dark gray on dark navy/i.test(raw)) {
    return "the main headline and badges look very dim against the dark background on phones";
  }
  if (/plain text\s*\(0 tel:\s*links?\)/i.test(raw)) {
    const phoneMatch = raw.match(/(\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4})/);
    if (phoneMatch) {
      return `your ${phoneMatch[1]} phone number is plain text on phones so callers cannot tap to dial`;
    }
    return "your phone number is plain text on phones so callers cannot tap to dial";
  }
  if (/area code 575 instead of 727/i.test(raw)) {
    return "the footer phone link dials the wrong area code (575 instead of 727) on phones";
  }
  if (/dial 3 conflicting numbers/i.test(raw)) {
    return "the call buttons on mobile dial three different phone numbers";
  }
  if (/dial \(833\) 620-9580 instead of displayed \(813\) 247-2278/i.test(raw)) {
    return "the call button dials an 833 number instead of your main (813) 247-2278 line";
  }
  if (/missing a digit \(919997480\)/i.test(raw)) {
    return "the mid-page call link is missing a digit so mobile callers cannot get through";
  }
  if (/CAII NOW/i.test(raw)) {
    return 'the main button on mobile reads "CAII NOW" and the phone links split apart';
  }
  if (/double stacked intrusive popups/i.test(raw)) {
    return "two stacked popups cover the entire phone screen right when someone lands on your site";
  }
  if (/blank dark header and giant empty white hero/i.test(raw)) {
    return "the top of the site loads blank with missing images and no tap-to-call button on phones";
  }
  if (/owner badge overlaps Jeremy's head/i.test(raw)) {
    return "an owner badge overlaps the photo at the top and a cookie banner covers your trust badges on phones";
  }
  if (/sticky bottom Call\/Book bar overlaps/i.test(raw)) {
    return "the sticky bottom bar overlaps your main buttons on phones and the About page still shows template text";
  }
  if (/no phone or tap-to-call button in mobile header\/hero/i.test(raw)) {
    return "there is no tap-to-call button near the top of the mobile page";
  }
  if (/stacked contact bar and double logo push H1/i.test(raw)) {
    return "the stacked header pushes your main headline way down the phone screen while a cookie popup blocks the buttons";
  }
  if (/horizontal overflow.*pushes top license bar/i.test(raw)) {
    return "the page scrolls sideways on phones and cuts off your navigation and inspection form";
  }
  if (/crops red \(727\) 344-0133 button in half/i.test(raw)) {
    return "the tall header cuts your (727) 344-0133 call button in half on phones";
  }
  if (/crops hero headline on both edges/i.test(raw)) {
    return "the page scrolls sideways on phones and cuts off your headline and logo";
  }
  if (/menu button overlaps social icons/i.test(raw)) {
    return "the mobile menu button overlaps your icons and the call buttons crowd together";
  }
  if (/top-bar phone wraps across 3 vertical lines/i.test(raw)) {
    return "the phone number wraps into three lines at the top and a chat icon covers your call button on phones";
  }
  if (/desktop-only fixed-width layout.*horizontal overflow/i.test(raw)) {
    return "the page loads too wide on phones so text and contact details get cut off on the right side";
  }
  if (/unresponsive horizontal overflow.*clips hero headline/i.test(raw)) {
    return "the page scrolls sideways on phones and clips off your headline and Schedule Now button";
  }
  if (/blank white screen on initial mobile load/i.test(raw)) {
    return "the top screen can load blank on phones and the phone number is not tap-to-call";
  }
  if (/no click-to-call or quote CTA above fold/i.test(raw)) {
    return "there is no tap-to-call or quote button near the top of the mobile screen";
  }
  if (/zero click-to-call button or tel: link anywhere/i.test(raw)) {
    return "none of the phone numbers on the homepage are tap-to-call on mobile";
  }
  if (/giant cookie consent modal covers 35%/i.test(raw)) {
    return "a large cookie popup covers the bottom third of the phone screen and hides your text-us button";
  }
  if (/multi-line H1 pushes both Free Estimate/i.test(raw)) {
    return "the tall headline pushes your call and free estimate buttons off the first phone screen";
  }
  if (/blank white gap at top/i.test(raw)) {
    return "a tall blank white gap at the top pushes your headline and booking button off the phone screen";
  }
  if (/large cookie consent banner covers bottom third/i.test(raw)) {
    return "a large cookie banner covers the bottom of the phone screen and there is no call button up top";
  }
  if (/stacked mobile header pushes main headline and primary CTA/i.test(raw)) {
    return "the tall mobile header pushes your headline down while a floating call widget overlaps the menu";
  }
  if (/floating review and Same-Day badges cover logo/i.test(raw)) {
    return "floating badges cover your logo and license number on phones and cut off the Book Service button";
  }
  if (/large blank white gap below mobile header/i.test(raw)) {
    return "a tall blank gap under the mobile header pushes your headline down and hides the quote button";
  }
  if (/dark navy overlay rectangle and horizontal scrollbar/i.test(raw)) {
    return "a dark box and sideways scroll hide the top screen of your site on phones";
  }
  if (/dark overlay box overlaps right edge of Phone/i.test(raw)) {
    return "the tall header pushes your Call Now button down and a dark box overlaps the phone field";
  }
  if (/dark mobile header renders completely blank/i.test(raw)) {
    return "the mobile header looks blank with your logo and phone number hard to see";
  }
  if (/under-construction notice/i.test(raw)) {
    return "the mobile site scrolls sideways and shows an under-construction notice up top";
  }
  if (/empty dark-navy box pushing headline/i.test(raw)) {
    return "the top box on mobile loads empty and pushes your headline and quote button off the screen";
  }
  if (/cropped tech photo \(face cut off\)/i.test(raw)) {
    return "the top mobile screen shows a cropped photo with no headline or tap-to-call button";
  }
  if (/stuck over mobile header|preloader spinner/i.test(raw)) {
    return "a loading spinner sits stuck over the mobile header and the phone number is not tap-to-call";
  }
  if (/10% off popup hijacks mobile load/i.test(raw)) {
    return "a full-screen popup hijacks the phone screen right on load and the stats behind it look broken";
  }
  if (/chat widget covers bottom 30%/i.test(raw)) {
    return "a dark chat widget covers the bottom third of the phone screen and buries your service button";
  }
  if (/raw staging URL/i.test(raw)) {
    return "the browser tab still shows an old staging link and no phone number appears on the homepage";
  }
  if (/broken 404 hero background/i.test(raw)) {
    return "the top background image fails to load on phones and the menu button is hard to tap";
  }
  if (/264px stacked mobile header/i.test(raw)) {
    return "the tall mobile header fills a third of the phone screen and makes the headline hard to read";
  }
  if (/Privacy Settings modal obscures/i.test(raw)) {
    return "a privacy popup covers your headline and call button right when the site loads on phones";
  }
  if (/460px stacked mobile header/i.test(raw)) {
    return "the tall header pushes your main headline off the phone screen and a popup covers the contact buttons";
  }
  if (/navy hero stops short/i.test(raw)) {
    return "there is no quote button near the top on phones and the footer phone number is not tap-to-call";
  }
  if (/Plumbing Services Nea r You/i.test(raw)) {
    return "there is a small typo in the main heading and no quote button near the top on phones";
  }
  if (/leftover \/handyman-services\//i.test(raw)) {
    return "the oversized logo box hangs over the top photo and the footer still has leftover handyman links";
  }
  if (/reviews widget stalls forever/i.test(raw)) {
    return 'the reviews section gets stuck showing "Loading reviews" on phones';
  }
  if (/carousel arrow overlaps headline/i.test(raw)) {
    return "there is no phone or quote button up top on mobile and some info links are broken";
  }
  if (/cookie modal covers bottom 38%/i.test(raw)) {
    return "the site loads very slowly on phones and a cookie popup covers both main buttons";
  }
  if (/Sticky Call pill overlaps logo/i.test(raw)) {
    return "the floating call button overlaps your logo on phones and icons cover the service labels";
  }
  if (/top-left header logo is invisible/i.test(raw)) {
    return "the top-left logo blends into the dark bar on phones and there is no call button up top";
  }
  if (/subtext spills outside its semi-transparent card/i.test(raw)) {
    return "there is no quote button near the top on phones and the text spills out of the hero box";
  }

  // General fallback cleaner (never cuts mid-clause, strips all dev jargon)
  const translated = raw
    .replace(/\bat\s+390x844,?\s*/gi, "on phones ")
    .replace(/\b390x844\s*/gi, "phone ")
    .replace(/\b(?:y=\d+(?:px)?|~?\d+px)\s*/gi, "")
    .replace(/\bviewport\b/gi, "phone screen")
    .replace(/\bH1\b/g, "headline")
    .replace(/\bCTAs?\b/gi, "call or quote button")
    .replace(/\btel:\s*links?\b/gi, "tap-to-call link")
    .replace(/\bCORS\b/gi, "loading")
    .replace(/\battachShadow\b/gi, "script")
    .replace(/\bmixed-content\b/gi, "blocked font")
    .replace(/\bReact error #\d+\b/gi, "page error")
    .replace(/\bHTTP\s*500\b/gi, "broken error page")
    .replace(/\bJS syntax error\b/gi, "page script error")
    .replace(/\bDivi\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();

  // Take first complete clause before semicolon or " while "
  let clause = translated
    .split(/;|\.\s+/)[0]
    .replace(/\s*,\s*/g, ", ")
    .replace(/[.,;:\s]+$/, "")
    .trim();

  // Strip trailing dangling word if any
  const words = clause.split(/\s+/);
  while (words.length > 4 && DANGLING_END_RE.test(words[words.length - 1])) {
    words.pop();
  }
  clause = words.join(" ").replace(/[.,;:\s]+$/, "");
  if (/^[A-Z][a-z]/.test(clause)) {
    clause = `${clause.charAt(0).toLowerCase()}${clause.slice(1)}`;
  }
  return clause;
}

export function inferTimezone(state, city) {
  const st = String(state || "").toUpperCase();
  if (st === "TN" && /nashville|franklin|hendersonville|brentwood/i.test(city || "")) {
    return "America/Chicago";
  }
  if (["TX", "IL", "MN", "MO", "KS", "OK", "AL", "LA", "MS", "WI"].includes(st)) {
    return "America/Chicago";
  }
  if (["CO", "UT", "NM", "WY", "MT"].includes(st)) return "America/Denver";
  if (st === "AZ") return "America/Phoenix";
  if (["CA", "WA", "OR", "NV"].includes(st)) return "America/Los_Angeles";
  if (EASTERN_STATES.has(st)) return "America/New_York";
  return "America/New_York";
}

export function isGatekeeperEmail(email) {
  const local = String(email || "").split("@")[0].toLowerCase();
  return /^(info|office|service|support|sales|dispatch|contactus|contact|hello|admin|cci|comfort|billing|help|general|frontdesk|estimate|estimates)$/i.test(
    local
  ) || /\.csr$/i.test(local);
}

export function sanitizeSubject(s) {
  return String(s || "")
    .replace(/&/g, "and")
    .replace(/["%<>|—]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

const CONTROL_OPENERS = [
  (co) => `I pulled up ${co} on my phone earlier and noticed something quick.`,
  (co) => `Opened ${co} on my phone today and caught a small snag.`,
  (co) => `Quick heads up after checking ${co} on mobile.`,
  (co) => `Looked at ${co} on my phone just now and spotted an issue.`,
];

export function buildCanSpamFooter() {
  const addr = String(process.env.BUSINESS_POSTAL_ADDRESS || "").trim();
  const orgLine = addr ? `Fieldward | ${addr}` : "Fieldward | United Kingdom";
  return `\n\nPS - Reply "stop" anytime and I will remove you immediately.\n${orgLine}`;
}

export function buildControlCopy(p, idx, campaignType = "owner_direct") {
  const firstName = inferFirstName(p.notes, p.business_name);
  const co = cleanCompany(p.business_name);
  const bug = cleanNaturalBug(p.mobile_flaw);
  const opener = CONTROL_OPENERS[idx % CONTROL_OPENERS.length](co);
  const city = String(p.city || "").split(",")[0].trim() || "local";
  const greeting = formatGreeting("Hi", firstName, campaignType === "gatekeeper");
  const ask =
    campaignType === "gatekeeper" && !firstName
      ? "Mind passing this to the owner? Happy to send a quick mockup of how I'd clean it up."
      : "Happy to send a quick mockup of how I'd clean it up. No pressure if you're already set.";

  const body = `${greeting}

${opener} Right now, ${bug}. That tends to make ${city} callers bounce.

${ask}

Emeka${buildCanSpamFooter()}`;

  const subjects = [
    `quick thing on ${co} mobile site`,
    `heads up on your phone layout`,
    `noticed this on ${co} on my phone`,
    `${co} mobile view`,
  ];

  return {
    subject: sanitizeSubject(subjects[idx % subjects.length]),
    body,
    bug,
    firstName,
  };
}

export function buildChallengerCopy(p, idx, campaignType = "owner_direct") {
  const firstName = inferFirstName(p.notes, p.business_name);
  const co = cleanCompany(p.business_name);
  const bug = cleanNaturalBug(p.mobile_flaw);
  const greeting = formatGreeting("Hey", firstName, campaignType === "gatekeeper");
  const ask =
    campaignType === "gatekeeper" && !firstName
      ? "Could you pass this over to whoever handles the site? Happy to send a quick screenshot of what I'm seeing."
      : "Not sure if someone already handles your site, so figured I'd mention it. Want me to send a quick screenshot of what I'm seeing?";

  const body = `${greeting}

Tried checking ${co} on my phone earlier. Right now, ${bug}.

${ask}

Emeka${buildCanSpamFooter()}`;

  const subjects = [
    `quick question about ${co} site`,
    `spotted this on ${co} mobile`,
  ];

  return {
    subject: sanitizeSubject(subjects[idx % subjects.length]),
    body,
    bug,
    firstName,
  };
}

export function lintHumanCopy(slug, variant, subject, body, opts = {}) {
  const issues = [];
  const allowUrl = Boolean(opts.allowUrl);
  const minWords = opts.minWords ?? 24;
  const maxWords = opts.maxWords ?? 110;
  const words = body.trim().split(/\s+/).length;

  if (words < minWords || words > maxWords) issues.push(`words=${words}`);
  if (!allowUrl && /https?:\/\/|www\./i.test(body)) issues.push("contains_url");
  if (/["%<>|&—]/.test(subject)) issues.push(`bad_subject=${subject}`);
  if (/\s,\s/.test(body)) issues.push("bad_comma_spacing");
  if (/,\s*\./.test(body)) issues.push("comma_before_period");
  if (/\b(?:Faith|West|Mad|Military|Harvey|Choice|Graywater|Melo|Bart|Sheffield|Wormley|Tampa|JJM)\s+team\b/i.test(body)) {
    issues.push("mangled_team_greeting");
  }

  // Check each sentence for dangling endings
  const sentences = body.split(/[.!?]\s+|\n+/);
  for (const s of sentences) {
    const trimmed = s.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("Right now,")) {
      if (DANGLING_END_RE.test(trimmed)) {
        issues.push(`dangling_clause=${trimmed.slice(-24)}`);
      }
    }
  }

  for (const re of BANNED_AI_PATTERNS) {
    if (re.test(body) || re.test(subject)) {
      issues.push(`banned_pattern=${re}`);
    }
  }
  for (const re of DEV_JARGON_PATTERNS) {
    if (re.test(body) || re.test(subject)) {
      issues.push(`dev_jargon=${re}`);
    }
  }

  if (issues.length > 0) {
    console.error(`FAIL ${slug} (${variant}): ${issues.join(", ")}`);
    return false;
  }
  return true;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const statusFilter = args.status || "draft_staged";
  const batchTag = args.batch || "02";
  const challengerRatio = Math.min(0.5, Math.max(0, Number(args.ratio ?? 0.3)));
  const outPath = args.out
    ? path.resolve(ROOT, args.out)
    : path.join(ROOT, "ops", "outreach", `hunter-batch-${batchTag}.csv`);

  const prospects = parseCsv(fs.readFileSync(PROSPECTS_CSV, "utf8"));
  const seenEmails = new Set();
  const seenDomains = new Set();
  const eligible = [];

  for (const p of prospects) {
    if (p.status !== statusFilter) continue;
    const email = (p.contact_email || "").trim().toLowerCase();
    if (!email || !email.includes("@") || email === "demo") continue;
    const domain = rootDomain(p.current_url);
    if (seenEmails.has(email) || (domain && seenDomains.has(domain))) continue;
    seenEmails.add(email);
    if (domain) seenDomains.add(domain);
    eligible.push(p);
  }

  if (eligible.length === 0) {
    throw new Error(`No eligible prospects found with status="${statusFilter}".`);
  }

  const challengerCount = Math.round(eligible.length * challengerRatio);
  const step = challengerCount > 0 ? eligible.length / challengerCount : 9999;
  const challengerIdx = new Set();
  for (let i = 0; i < challengerCount; i += 1) {
    challengerIdx.add(Math.min(eligible.length - 1, Math.floor(i * step + step / 2)));
  }

  const headers = [
    "email",
    "first_name",
    "company",
    "trade",
    "city",
    "state",
    "subject",
    "email_1_body",
    "custom_bug",
    "timezone",
    "experiment_variant",
  ];

  const outputLines = [headers.join(",")];
  let controlCount = 0;
  let actualChallengerCount = 0;
  let failures = 0;

  eligible.forEach((p, idx) => {
    const variant = challengerIdx.has(idx) ? "challenger" : "control";
    const campaignType = isGatekeeperEmail(p.contact_email) ? "gatekeeper" : "owner_direct";
    const copy =
      variant === "challenger"
        ? buildChallengerCopy(p, idx, campaignType)
        : buildControlCopy(p, idx, campaignType);

    if (!lintHumanCopy(p.slug, variant, copy.subject, copy.body)) {
      failures += 1;
    }

    if (variant === "challenger") actualChallengerCount += 1;
    else controlCount += 1;

    const rowVals = [
      p.contact_email.trim(),
      copy.firstName || "there",
      p.business_name,
      p.trade,
      p.city,
      p.state,
      copy.subject,
      copy.body,
      copy.bug,
      inferTimezone(p.state, p.city),
      variant,
    ];
    outputLines.push(rowVals.map(csvEscape).join(","));
  });

  if (failures > 0) {
    throw new Error(`Export aborted: ${failures} Anti-AI / grammar lint failures.`);
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${outputLines.join("\n")}\n`, "utf8");

  console.log(`\nHuman-linted Hunter CSV exported: ${outPath}`);
  console.log(
    `  Rows: ${eligible.length} | control: ${controlCount} | challenger: ${actualChallengerCount} | em dashes: 0 | AI clichés: 0 | jargon: 0 | truncated: 0\n`
  );
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));

if (isDirectRun) {
  try {
    main();
  } catch (err) {
    console.error(`\n[export-hunter-csv] ERROR: ${err.message}\n`);
    process.exit(1);
  }
}
