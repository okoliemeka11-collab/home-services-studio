import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import {
  buildChallengerCopy,
  buildControlCopy,
  cleanCompany,
  cleanNaturalBug,
  inferFirstName,
  inferTimezone,
  isGatekeeperEmail,
  lintHumanCopy,
  parseArgs,
  parseCsv,
  rootDomain,
  csvEscape,
} from "./export-hunter-csv.mjs";

const ROOT = process.cwd();
const PROSPECTS_CSV = path.join(ROOT, "ops", "prospects.csv");
const GENERATED_PROSPECTS_JSON = path.join(ROOT, "src", "data", "generated-prospects.json");
const DRIP_QUEUE_JSON = path.join(ROOT, "ops", "outreach", "drip-queue.json");
const CONTACT_FORM_MD = path.join(ROOT, "ops", "outreach", "contact-form-queue.md");
const VERIFIED_CACHE_JSON = path.join(ROOT, "ops", "outreach", "verified-cache.json");

const BASE_PREVIEW_HOST = "https://getfieldward.com";
const SENDER_SLOTS = [1, 2, 3];

const FRANCHISE_BLOCKLIST = [
  "rotorooter",
  "ars.com",
  "serviceexperts",
  "mrrooter",
  "benjaminfranklinplumbing",
  "onehourheatandair",
  "mistersparky",
  "angieslist",
  "angi.com",
  "yelp.com",
  "thumbtack",
  "homeadvisor",
  "bbb.org",
  "facebook.com",
  "instagram.com",
];

const CITY_AREA_CODES = {
  Tampa: "813",
  "St. Petersburg": "727",
  Clearwater: "727",
  Orlando: "407",
  Dallas: "214",
  "Dallas-Fort Worth": "214",
  "Fort Worth": "817",
  Austin: "512",
  "San Antonio": "210",
  Bedford: "817",
  Nashville: "615",
  Hendersonville: "615",
  Franklin: "615",
  Charlotte: "704",
  Raleigh: "919",
  Cary: "919",
};

function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function makeShortBrand(businessName) {
  const cleaned = cleanCompany(businessName)
    .replace(/\b(Plumbing|Roofing|Heating|Cooling|Air Conditioning|Air|A\/C|Mechanicals?|Mechanical|Services?|Contracting|Gutters|Exterior|Solutions)\b.*$/i, "")
    .replace(/&\s*$/, "")
    .trim();
  const base = cleaned.length >= 3 ? cleaned : cleanCompany(businessName).split(/\s+/).slice(0, 2).join(" ");
  return base.length > 20 ? base.split(/\s+/).slice(0, 2).join(" ") : base;
}

function extractPhone(row) {
  const combined = `${row.mobile_flaw || ""} ${row.notes || ""}`;
  // Avoid wrong/fake dial targets listed in flaw descriptions when a displayed number is mentioned
  const preferred = combined.match(/displayed\s*(\(\d{3}\)\s*\d{3}-\d{4})/i);
  if (preferred) {
    const p = preferred[1];
    return { phone: p, phoneHref: p.replace(/\D/g, "") };
  }
  const m = combined.match(/(\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4})/);
  if (m) {
    const digits = m[1].replace(/\D/g, "");
    if (digits.length === 10 && !digits.startsWith("833")) {
      const formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
      return { phone: formatted, phoneHref: digits };
    }
  }
  const area = CITY_AREA_CODES[row.city] || "555";
  return { phone: `(${area}) 555-0148`, phoneHref: `${area}5550148` };
}

function extractLicense(row) {
  const notes = String(row.notes || "");
  const patterns = [
    /\b(?:FL\s+|TX\s+|NC\s+|TN\s+)?Lic(?:ense)?\.?\s*(?:CMC\s*)?#?([A-Z0-9][A-Z0-9-]{3,16})/i,
    /\b(RMP[- ]?[A-Z]?[- ]?\d{4,7})\b/i,
    /\b(TACLA\s*\d{4,7}[A-Z]?)\b/i,
    /\b(TACLB\d{4,10}[A-Z]?)\b/i,
    /\b((?:CCC|CFC|CAC|CGC)\d{5,9})\b/i,
  ];
  for (const re of patterns) {
    const m = notes.match(re);
    if (m && m[1]) {
      const prefix = row.state ? `${row.state} Lic #` : "Lic #";
      return `${prefix}${m[1].replace(/^#/, "").trim()}`;
    }
  }
  return row.state ? `${row.state} Licensed & Insured` : "Licensed & Insured";
}

function extractRatingAndReviews(row) {
  const notes = String(row.notes || "");
  const ratingMatch = notes.match(/\b([45]\.\d)\s*(?:stars?|Google|\/5|avg)?/i);
  const reviewMatch = notes.match(/\b(\d{1,3}(?:,\d{3})*\+?)\s*(?:Google\s*)?reviews?/i);
  const rating = ratingMatch ? ratingMatch[1] : "4.9";
  const reviewCount = reviewMatch ? reviewMatch[1].replace(/\+$/, "") : "120";
  return { rating, reviewCount };
}

function extractYearsLabel(row) {
  const notes = String(row.notes || "");
  const yrs = notes.match(/\b(\d{2}\+?)\s*(?:yrs?|years?)\b/i);
  if (yrs) return `${yrs[1].replace(/\+$/, "")}+ Years`;
  const since = notes.match(/\bsince\s+(19\d{2}|20[0-2]\d)\b/i);
  if (since) {
    const diff = Math.max(5, 2026 - Number(since[1]));
    return `${diff}+ Years`;
  }
  return "Local Team";
}

function normalizeTrade(t) {
  const v = String(t || "").toLowerCase();
  if (v.includes("hvac") || v.includes("air") || v.includes("heat") || v.includes("cool")) return "hvac";
  if (v.includes("roof")) return "roofing";
  return "plumbing";
}

function buildDynamicProfile(row) {
  const { phone, phoneHref } = extractPhone(row);
  const { rating, reviewCount } = extractRatingAndReviews(row);
  return {
    slug: row.slug,
    businessName: cleanCompany(row.business_name),
    shortBrand: makeShortBrand(row.business_name),
    trade: normalizeTrade(row.trade),
    city: row.city || "Local",
    state: row.state || "US",
    phone,
    phoneHref,
    licenseNumber: extractLicense(row),
    rating,
    reviewCount,
    yearsLabel: extractYearsLabel(row),
    contactEmail: row.contact_email || undefined,
    currentUrl: row.current_url || undefined,
    isDemo: false,
  };
}

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

// ---------- Stage 1: Optional £0/mo Free-API Lead Sourcing (Serper Google Ads + Apify Free Maps) ----------

async function fetchActiveGoogleAdsDomains(serperKey, trade, city) {
  const adsDomains = new Set();
  if (!serperKey) return adsDomains;
  try {
    const res = await fetch("https://google.serper.dev/search", {
      method: "POST",
      headers: {
        "X-API-KEY": serperKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ q: `${trade} ${city}`, gl: "us", num: 10 }),
    });
    if (!res.ok) return adsDomains;
    const data = await res.json();
    for (const ad of data.ads || []) {
      const dom = rootDomain(ad.link || "");
      if (dom && !FRANCHISE_BLOCKLIST.some((b) => dom.includes(b))) {
        adsDomains.add(dom);
      }
    }
    console.log(`  [Serper] Found ${adsDomains.size} active Google Ads domains for "${trade} ${city}"`);
  } catch (err) {
    console.warn(`  [Serper] Skipped: ${err.message}`);
  }
  return adsDomains;
}

async function fetchApifyMapsLeads(apifyToken, trade, city, maxLeads) {
  if (!apifyToken) return [];
  try {
    const url = `https://api.apify.com/v2/acts/compass~crawler-google-places/run-sync-get-dataset-items?token=${encodeURIComponent(apifyToken)}&timeout=90`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        searchStringsArray: [`${trade} in ${city}`],
        maxCrawledPlacesPerSearch: Math.min(25, maxLeads),
        language: "en",
        skipClosedPlaces: true,
      }),
    });
    if (!res.ok) {
      console.warn(`  [Apify] HTTP ${res.status}; skipping Maps discovery.`);
      return [];
    }
    const items = await res.json();
    if (!Array.isArray(items)) return [];
    const filtered = items.filter((item) => {
      const web = String(item.website || "").toLowerCase();
      if (!web || !web.startsWith("http")) return false;
      if (FRANCHISE_BLOCKLIST.some((b) => web.includes(b))) return false;
      const reviews = Number(item.reviewsCount || 0);
      const stars = Number(item.totalScore || 0);
      return reviews >= 20 && stars >= 4.3;
    });
    console.log(`  [Apify] Retrieved ${filtered.length} qualified independent shops for "${trade} in ${city}"`);
    return filtered;
  } catch (err) {
    console.warn(`  [Apify] Skipped: ${err.message}`);
    return [];
  }
}

// ---------- Stage 2: Optional Reoon Free API Email Verification (20/day free refill) ----------

async function verifyEmailsWithReoon(reoonKey, emails, offline) {
  const cache = readJsonSafe(VERIFIED_CACHE_JSON, {});
  if (offline || !reoonKey) return cache;

  let checksDone = 0;
  const maxChecks = 18; // safely inside Reoon's 20/day permanent free daily allowance
  for (const rawEmail of emails) {
    const email = String(rawEmail || "").trim().toLowerCase();
    if (!email || !email.includes("@")) continue;
    if (cache[email]) continue;
    if (checksDone >= maxChecks) break;
    try {
      const url = `https://emailverifier.reoon.com/api/v1/verify?email=${encodeURIComponent(email)}&key=${encodeURIComponent(reoonKey)}&mode=power`;
      const res = await fetch(url);
      if (!res.ok) break;
      const data = await res.json();
      const status = String(data.status || "unknown").toLowerCase();
      cache[email] = { status, checked_at: new Date().toISOString() };
      checksDone += 1;
    } catch {
      break;
    }
  }

  fs.mkdirSync(path.dirname(VERIFIED_CACHE_JSON), { recursive: true });
  fs.writeFileSync(VERIFIED_CACHE_JSON, `${JSON.stringify(cache, null, 2)}\n`, "utf8");
  console.log(`  [Reoon] Verified ${checksDone} new emails (cache total: ${Object.keys(cache).length})`);
  return cache;
}

// ---------- Stage 3: Optional Gemini 3.5 Flash-Lite One-Sentence Bug Polisher ----------

async function polishBugWithGemini(geminiKey, company, rawFlaw, fallbackBug) {
  if (!geminiKey) return fallbackBug;
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(geminiKey)}`;
    const prompt = [
      "Rewrite this mobile website bug into one natural, lowercase plain-English clause (max 18 words) a US plumber/roofer/HVAC owner immediately understands.",
      "Rules: NO em dash, NO jargon (no px, viewport, H1, CTA, tel:, CORS, 390x844), NO URLs, NO sales pitch.",
      `Company: ${company}`,
      `Raw flaw: ${rawFlaw}`,
    ].join("\n");
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
          responseSchema: {
            type: "object",
            properties: { plain_bug: { type: "string" } },
            required: ["plain_bug"],
          },
        },
      }),
    });
    if (!res.ok) return fallbackBug;
    const json = await res.json();
    const txt = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const parsed = JSON.parse(txt);
    const candidate = String(parsed.plain_bug || "").trim().replace(/[.,;:\s]+$/, "");
    if (!candidate || candidate.length < 18 || candidate.length > 130) return fallbackBug;
    return candidate;
  } catch {
    return fallbackBug;
  }
}

function buildFollowUpTouches(firstName, co, bug, city) {
  const hi = firstName ? `Hey ${firstName},` : "Hey there,";
  const touch2 = `${hi} following up once in case you were out on jobs. The reason I flagged ${co} is that ${bug}, and phone visitors searching ${city} usually tap the next listing in a few seconds. Happy to send over a quick mockup link if you want to see it.

Emeka`;

  const touch3 = `${hi} I already sketched a cleaner mobile version for ${co} showing how the top screen and call button could look on a phone. Want me to drop the link here? Totally fine if you're happy with the current site.

Emeka`;

  const touch4 = `${hi} no worries at all if updating the website is not on your list right now. I'll leave you to it and won't keep following up. Hope the rest of the month treats you well.

Emeka`;

  return { touch2, touch3, touch4 };
}

function buildContactFormMessage(row) {
  const co = cleanCompany(row.business_name);
  const bug = cleanNaturalBug(row.mobile_flaw);
  const firstName = inferFirstName(row.notes, row.business_name);
  const hi = firstName ? `Hi ${firstName},` : `Hi ${co} team,`;
  return `${hi} checked your site on my phone today and spotted that ${bug}. That tends to cost local calls. I put together a quick cleaner mobile preview if you want to take a look. Reply here with the best email and I'll send it over.

Emeka`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const offline = Boolean(args.offline);
  const cityArg = String(args.city || "Tampa, FL");
  const tradeArg = String(args.trade || "plumbing");
  const maxLeads = Math.min(25, Math.max(5, Number(args["max-leads"] || 20)));

  const serperKey = offline ? "" : process.env.SERPER_API_KEY || "";
  const apifyToken = offline ? "" : process.env.APIFY_TOKEN || "";
  const reoonKey = offline ? "" : process.env.REOON_API_KEY || "";
  const geminiKey = offline ? "" : process.env.GEMINI_API_KEY || "";

  console.log(
    `\n=== Fieldward £0/mo Outreach Pipeline (${offline ? "OFFLINE" : "CLOUD"}) ===`
  );

  // Read existing prospects CSV
  const prospects = parseCsv(fs.readFileSync(PROSPECTS_CSV, "utf8"));
  const existingDomains = new Set(prospects.map((p) => rootDomain(p.current_url)).filter(Boolean));

  // Optional Stage 1: Free API Discovery (Serper Google Ads + Apify Maps)
  let activeAdsDomains = new Set();
  if (!offline && serperKey) {
    activeAdsDomains = await fetchActiveGoogleAdsDomains(serperKey, tradeArg, cityArg);
  }
  if (!offline && apifyToken) {
    const [cityPart, statePart] = cityArg.split(",").map((s) => s.trim());
    const foundPlaces = await fetchApifyMapsLeads(apifyToken, tradeArg, cityArg, maxLeads);
    const csvHeaders = Object.keys(prospects[0] || {});
    const appendedLines = [];
    for (const place of foundPlaces) {
      const dom = rootDomain(place.website);
      if (!dom || existingDomains.has(dom)) continue;
      existingDomains.add(dom);
      const slug = slugify(`${place.title}-${cityPart}`);
      const isAdSpender = activeAdsDomains.has(dom);
      const newRow = {
        slug,
        business_name: place.title,
        trade: normalizeTrade(tradeArg),
        city: cityPart || "Local",
        state: statePart || "US",
        current_url: place.website,
        mobile_flaw: "Pending live 390x844 mobile audit",
        contact_email: "",
        fb_ig_url: "",
        preview_url: "",
        channel: "contact_form",
        status: "pending_audit",
        sent_date: "",
        followup_date: "",
        notes: `${place.totalScore || 4.8} stars / ${place.reviewsCount || 0} Google reviews${isAdSpender ? "; active Google Ads spender" : ""}`,
      };
      prospects.push(newRow);
      appendedLines.push(csvHeaders.map((h) => csvEscape(newRow[h] || "")).join(","));
    }
    if (appendedLines.length > 0) {
      fs.appendFileSync(PROSPECTS_CSV, `\n${appendedLines.join("\n")}\n`, "utf8");
      console.log(`  [CSV] Appended ${appendedLines.length} new Maps leads to ops/prospects.csv`);
    }
  }

  // Stage 2: Build DynamicPreviewProfile[] for EVERY non-demo row in prospects.csv
  const dynamicProfiles = prospects
    .filter((p) => p.slug && !p.slug.startsWith("demo-") && p.status !== "demo")
    .map(buildDynamicProfile);

  fs.mkdirSync(path.dirname(GENERATED_PROSPECTS_JSON), { recursive: true });
  fs.writeFileSync(
    GENERATED_PROSPECTS_JSON,
    `${JSON.stringify(dynamicProfiles, null, 2)}\n`,
    "utf8"
  );

  // Stage 3: Verify queued emails via Reoon Free API (if configured)
  const queuedCandidates = prospects.filter(
    (p) =>
      (p.status === "draft_staged" || p.status === "ready_email") &&
      p.contact_email &&
      p.contact_email.includes("@") &&
      p.contact_email.toLowerCase() !== "demo"
  );
  const verifiedCache = await verifyEmailsWithReoon(
    reoonKey,
    queuedCandidates.map((p) => p.contact_email),
    offline
  );

  // Stage 4: Build clean drip-queue.json assigned round-robin across SENDER_SLOT 1/2/3
  const seenEmails = new Set();
  const seenDomains = new Set();
  const dripLeads = [];
  let lintFailures = 0;

  for (let i = 0; i < queuedCandidates.length; i += 1) {
    const p = queuedCandidates[i];
    const email = p.contact_email.trim().toLowerCase();
    const dom = rootDomain(p.current_url);
    if (seenEmails.has(email) || (dom && seenDomains.has(dom))) continue;

    const cachedStatus = verifiedCache[email]?.status;
    if (cachedStatus && ["invalid", "disposable", "spamtrap"].includes(cachedStatus)) {
      console.log(`  [Reoon] Skipping ${email} (status=${cachedStatus})`);
      continue;
    }

    seenEmails.add(email);
    if (dom) seenDomains.add(dom);

    const variant = i % 3 === 1 ? "challenger" : "control";
    const campaignType = isGatekeeperEmail(email) ? "gatekeeper" : "owner_direct";
    const baseCopy =
      variant === "challenger"
        ? buildChallengerCopy(p, i, campaignType)
        : buildControlCopy(p, i, campaignType);

    let bug = baseCopy.bug;
    if (geminiKey) {
      const polished = await polishBugWithGemini(geminiKey, p.business_name, p.mobile_flaw, bug);
      if (polished !== bug) {
        const testBody = baseCopy.body.replace(bug, polished);
        if (lintHumanCopy(p.slug, `${variant}-gemini`, baseCopy.subject, testBody)) {
          bug = polished;
        }
      }
    }

    const touch1 = baseCopy.body.replace(baseCopy.bug, bug);
    const co = cleanCompany(p.business_name);
    const city = String(p.city || "").split(",")[0].trim() || "your area";
    const { touch2, touch3, touch4 } = buildFollowUpTouches(baseCopy.firstName, co, bug, city);

    if (!lintHumanCopy(p.slug, `${variant}-t1`, baseCopy.subject, touch1)) lintFailures += 1;
    if (!lintHumanCopy(p.slug, `${variant}-t2`, baseCopy.subject, touch2)) lintFailures += 1;
    if (!lintHumanCopy(p.slug, `${variant}-t3`, baseCopy.subject, touch3)) lintFailures += 1;
    if (!lintHumanCopy(p.slug, `${variant}-t4`, baseCopy.subject, touch4)) lintFailures += 1;

    const isAdSpender =
      activeAdsDomains.has(dom) || /google ads|lsa|ad spender/i.test(p.notes || "");

    dripLeads.push({
      slug: p.slug,
      sender_slot: SENDER_SLOTS[dripLeads.length % SENDER_SLOTS.length],
      email: p.contact_email.trim(),
      first_name: baseCopy.firstName,
      company: co,
      trade: normalizeTrade(p.trade),
      city: p.city,
      state: p.state,
      timezone: inferTimezone(p.state, p.city),
      campaign_type: campaignType,
      intent_tier: isAdSpender ? "google_ads_active" : "high_severity_mobile",
      experiment_variant: variant,
      preview_url: `${BASE_PREVIEW_HOST}/preview/${p.slug}`,
      subject: baseCopy.subject,
      custom_bug: bug,
      touch_1: touch1,
      touch_2: touch2,
      touch_3: touch3,
      touch_4: touch4,
    });
  }

  if (lintFailures > 0) {
    throw new Error(`Aborted: ${lintFailures} Anti-AI / grammar lint failures in drip-queue.`);
  }

  const dripPayload = {
    generated_at: new Date().toISOString(),
    total_leads: dripLeads.length,
    slot_counts: {
      1: dripLeads.filter((l) => l.sender_slot === 1).length,
      2: dripLeads.filter((l) => l.sender_slot === 2).length,
      3: dripLeads.filter((l) => l.sender_slot === 3).length,
    },
    leads: dripLeads,
  };

  fs.mkdirSync(path.dirname(DRIP_QUEUE_JSON), { recursive: true });
  fs.writeFileSync(DRIP_QUEUE_JSON, `${JSON.stringify(dripPayload, null, 2)}\n`, "utf8");

  // Stage 5: Build Top-10 High-Urgency Contact-Form Queue (Days 1-14 warmup bridge)
  const formCandidates = prospects
    .filter(
      (p) =>
        p.status === "ready_form" ||
        (p.status === "ready_dm" && !p.contact_email)
    )
    .sort((a, b) => {
      const score = (r) => {
        if (/HTTP\s*500|WordPress critical error/i.test(r.mobile_flaw || "")) return 100;
        if (r.status === "ready_form") return 60;
        if (/high severity/i.test(r.notes || "")) return 40;
        return 20;
      };
      return score(b) - score(a);
    })
    .slice(0, 10);

  const mdLines = [
    "# Weekly Top-10 High-Urgency Contact-Form Queue (£0/mo Warmup Bridge)",
    "",
    `Generated: \`${new Date().toISOString().slice(0, 10)}\` · Target time: **<10 min/week** while your 3 outreach Gmail accounts warm up.`,
    "",
    "Why these convert fast: **5% to 15%+ reply rate** with zero email-domain warmup needed, because owners read contact-form alerts like customer leads.",
    "",
  ];

  formCandidates.forEach((row, idx) => {
    const msg = buildContactFormMessage(row);
    const previewUrl = `${BASE_PREVIEW_HOST}/preview/${row.slug}`;
    const urgency = /HTTP\s*500|critical error/i.test(row.mobile_flaw || "")
      ? "CRITICAL: LIVE CRASH"
      : row.status === "ready_form"
        ? "HIGH: CONTACT FORM"
        : "HIGH: NO EMAIL / SOCIAL + FORM";
    mdLines.push(
      `## ${idx + 1}. ${cleanCompany(row.business_name)} (${row.city}, ${row.state}) · ${urgency}`,
      `- **Website:** ${row.current_url || row.fb_ig_url}`,
      `- **Detected Flaw:** ${cleanNaturalBug(row.mobile_flaw)}`,
      `- **Instant Live Preview:** ${previewUrl}`,
      `- **Copy-Paste Message:**`,
      "```text",
      msg,
      "```",
      ""
    );
  });

  fs.mkdirSync(path.dirname(CONTACT_FORM_MD), { recursive: true });
  fs.writeFileSync(CONTACT_FORM_MD, `${mdLines.join("\n")}\n`, "utf8");

  // Stage 6: Regenerate clean hunter-batch-02.csv using repaired export-hunter-csv.mjs
  execFileSync(process.execPath, [path.join(ROOT, "scripts", "export-hunter-csv.mjs")], {
    stdio: "inherit",
  });

  console.log("Pipeline summary:");
  console.log(`  generated-prospects.json : ${dynamicProfiles.length} profiles`);
  console.log(
    `  drip-queue.json          : ${dripLeads.length} leads (Slot 1: ${dripPayload.slot_counts[1]}, Slot 2: ${dripPayload.slot_counts[2]}, Slot 3: ${dripPayload.slot_counts[3]})`
  );
  console.log(`  contact-form-queue.md    : ${formCandidates.length} urgent leads`);
  console.log("  Lint status              : PASS (0 em dashes, 0 clichés, 0 dev jargon, 0 truncations)\n");
}

main().catch((err) => {
  console.error(`\n[outreach-pipeline] ERROR: ${err.message}\n`);
  process.exit(1);
});
