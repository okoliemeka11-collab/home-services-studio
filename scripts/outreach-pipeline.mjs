import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import {
  buildCanSpamFooter,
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
} from "./export-hunter-csv.mjs";
import {
  auditPendingLeads,
  stripUtmParams,
  writeProspectsCsv,
} from "./audit-pending-leads.mjs";

const ROOT = process.cwd();
const PROSPECTS_CSV = path.join(ROOT, "ops", "prospects.csv");
const GENERATED_PROSPECTS_JSON = path.join(ROOT, "src", "data", "generated-prospects.json");
const DRIP_QUEUE_JSON = path.join(ROOT, "ops", "outreach", "drip-queue.json");
const CONTACT_FORM_MD = path.join(ROOT, "ops", "outreach", "contact-form-queue.md");
const SOCIAL_DM_QUEUE_JSON = path.join(ROOT, "ops", "outreach", "social-dm-queue.json");
const SOCIAL_DM_QUEUE_MD = path.join(ROOT, "ops", "outreach", "social-dm-queue.md");
const VERIFIED_CACHE_JSON = path.join(ROOT, "ops", "outreach", "verified-cache.json");

const CONFIRMED_SENT_SOCIAL_SLUGS = new Set(["boda-plumbing-charlotte"]);

const BASE_PREVIEW_HOST = "https://getfieldward.com";

const WEEKLY_METROS = [
  "Jacksonville, FL",
  "San Antonio, TX",
  "Columbus, OH",
  "Indianapolis, IN",
  "Kansas City, MO",
  "Phoenix, AZ",
  "Denver, CO",
  "Atlanta, GA",
  "Las Vegas, NV",
  "Salt Lake City, UT",
  "Houston, TX",
  "Dallas, TX",
  "Tampa, FL",
  "Orlando, FL",
  "Charlotte, NC",
  "Raleigh, NC",
  "Nashville, TN",
  "Austin, TX",
];

const WEEKLY_TRADES = ["plumbing", "hvac", "roofing"];

const FRANCHISE_BLOCKLIST = [
  "rotorooter",
  "rooterman",
  "ars.com",
  "serviceexperts",
  "mrrooter",
  "benjaminfranklinplumbing",
  "onehourheatandair",
  "mistersparky",
  "radiantplumbing",
  "stansac",
  "wrenchgroup",
  "horizonservices",
  "abchomeandcommercial",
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
  Jacksonville: "904",
  Dallas: "214",
  "Dallas-Fort Worth": "214",
  "Fort Worth": "817",
  Houston: "713",
  Austin: "512",
  "San Antonio": "210",
  Bedford: "817",
  Nashville: "615",
  Hendersonville: "615",
  Franklin: "615",
  Charlotte: "704",
  Raleigh: "919",
  Cary: "919",
  Phoenix: "602",
  Denver: "303",
  Atlanta: "404",
  Columbus: "614",
  Indianapolis: "317",
  "Kansas City": "816",
  "Las Vegas": "702",
  "Salt Lake City": "801",
};

function getIsoWeekNumber(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function parseActiveSlots(rawArg) {
  const raw = String(rawArg || process.env.ACTIVE_SENDER_SLOTS || "1,2,3");
  const parsed = raw
    .split(",")
    .map((s) => parseInt(s.trim(), 10))
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 9);
  return parsed.length > 0 ? Array.from(new Set(parsed)) : [1, 2, 3];
}

function readJsonSafe(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, ""));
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
    const diff = Math.max(5, 2027 - Number(since[1]));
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

export function normalizeSocialProfile(rawUrl) {
  const input = String(rawUrl || "").trim();
  if (!input || !/^https?:\/\//i.test(input)) return null;
  try {
    const u = new URL(input);
    const host = u.hostname.toLowerCase().replace(/^www\./, "").replace(/^m\./, "");
    if (host === "facebook.com") {
      if (/^\/profile\.php$/i.test(u.pathname)) {
        const id = u.searchParams.get("id");
        if (!id) return null;
        const profileUrl = `https://www.facebook.com/profile.php?id=${id}`;
        return { channel: "facebook", profileUrl, messengerUrl: profileUrl };
      }
      const cleanPath = u.pathname.replace(/\/+$/, "");
      if (!cleanPath || cleanPath === "/") return null;
      if (/(?:sharer|share\.php|plugins|dialog|policy|events|groups|watch|marketplace|login|help)/i.test(cleanPath)) {
        return null;
      }
      const segments = cleanPath.split("/").filter(Boolean);
      const profileUrl = `https://www.facebook.com/${segments.join("/")}`;
      const isDirectHandle =
        segments.length === 1 && !/^(?:pages|people|p|share|home)$/i.test(segments[0]);
      const messengerUrl = isDirectHandle ? `https://m.me/${segments[0]}` : profileUrl;
      return { channel: "facebook", profileUrl, messengerUrl };
    }
    if (host === "instagram.com") {
      const cleanPath = u.pathname.replace(/\/+$/, "");
      const segments = cleanPath.split("/").filter(Boolean);
      if (segments.length !== 1) return null;
      if (/^(?:p|reel|explore|accounts|stories|share)$/i.test(segments[0])) return null;
      const profileUrl = `https://www.instagram.com/${segments[0]}`;
      return { channel: "instagram", profileUrl, messengerUrl: profileUrl };
    }
    return null;
  } catch {
    return null;
  }
}

export function buildSocialDmCopy(row, idx, channel, tier) {
  const co = cleanCompany(row.business_name);
  const first = inferFirstName(row);
  const hasRealFirstName =
    first &&
    first.toLowerCase() !== "there" &&
    !/^(?:team|faith|west|mad|military|harvey|choice|graywater|melo|bart|sheffield|wormley|tampa|jjm)$/i.test(
      first
    );
  const greet = hasRealFirstName ? first : "team";
  const city = String(row.city || "").split(",")[0].trim() || "your area";
  const rawBug = cleanNaturalBug(row.mobile_flaw);
  const bugBase =
    rawBug && rawBug.length >= 12
      ? rawBug.replace(/\.+$/, "").replace(/^(?:on\s+)?mobile\s+/i, "").trim()
      : "your call button is easy to miss when someone opens your site on a phone";
  const bug = bugBase.length > 0 ? bugBase : "your call button is easy to miss on phones";
  const previewUrl = `${BASE_PREVIEW_HOST}/preview/${row.slug}`;

  const shortBug = (str, maxLen) => {
    const s = String(str || "").trim();
    if (s.length <= maxLen) return s;
    const sliced = s.slice(0, maxLen);
    const commaIdx = sliced.lastIndexOf(",");
    const base = commaIdx >= 35 ? sliced.slice(0, commaIdx) : sliced.slice(0, sliced.lastIndexOf(" "));
    return base.replace(/[\s,;:\-]+(?:and|or|with|to|for|of|the|a|an|that)?$/i, "").replace(/[\s,;:\-]+$/, "").trim();
  };

  const isStandalone = tier === "tier_1_fb_no_email" || tier === "tier_3_ig_warm";
  const templatesStandalone = [
    `Hey ${greet}, pulled up ${co} on my phone earlier and noticed ${bug}. Put together a cleaner mobile mockup for you. Mind if I drop the preview link here?`,
    `Hi ${greet}, saw ${co} while checking local ${normalizeTrade(row.trade)} sites in ${city}. On mobile, ${bug}. Want me to send over the quick preview I mocked up?`,
    `Hey ${greet}, quick heads up from opening ${co} on my phone today: ${bug}. Built a clean phone-first preview for your shop. Happy to drop the link here if helpful.`,
    `Hi ${greet}, respect what ${co} has built in ${city}. Opened your site on my phone and noticed ${bug}. Mind if I share a cleaner mobile mockup link here?`,
  ];
  const templatesDoubleTap = [
    `Hey ${greet}, sent a quick note by email too. Pulled up ${co} on my phone and spotted ${bug}. Want me to drop the live preview link right here?`,
    `Hi ${greet}, quick note in case my email got buried. On mobile, ${bug}. I mocked up a cleaner version for ${co}. Happy to drop the link here if you want a look.`,
    `Hey ${greet}, checking your ${normalizeTrade(row.trade)} site on my phone earlier and saw ${bug}. Already built a clean preview link for ${co}. Mind if I share it here?`,
    `Hi ${greet}, quick heads up on ${co} on mobile: ${bug}. Put together a fresh phone preview in case helpful. Want me to send the link here?`,
  ];

  const pool = isStandalone ? templatesStandalone : templatesDoubleTap;
  let dm1 = pool[idx % pool.length];
  if (dm1.length > 275) {
    dm1 = `Hey ${greet}, opened ${co} on my phone and noticed ${shortBug(bug, 95)}. Mind if I drop a cleaner mobile preview link here?`;
  }

  const dm2 = `Here is the live mobile preview I put together for ${co}: ${previewUrl}\n\nTake a quick look on your phone whenever you have a minute. If you like it, setup is $450 flat plus $49/mo hosting and edits, zero calls needed.`;
  const dmBump = isStandalone
    ? `Hey ${greet}, just checking back once on ${co} in case my last message got buried. Still happy to drop that quick mobile preview link right here if helpful.`
    : "";

  return { dm_1: dm1, dm_2_on_reply: dm2, dm_bump_day_5: dmBump, preview_url: previewUrl, bug };
}

// ---------- Stage 1: Free-API Lead Sourcing (Serper Google Ads + Apify Free Maps) ----------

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
      const web = stripUtmParams(item.website || "").toLowerCase();
      if (!web || !web.startsWith("http")) return false;
      if (FRANCHISE_BLOCKLIST.some((b) => web.includes(b))) return false;
      const reviews = Number(item.reviewsCount || 0);
      const stars = Number(item.totalScore || 0);
      // Keep independent owner-operated shops (skip mega PE roll-ups >1,200 reviews)
      return reviews >= 20 && reviews <= 1200 && stars >= 4.2;
    });
    console.log(`  [Apify] Retrieved ${filtered.length} independent shops (20-1200 reviews) for "${trade} in ${city}"`);
    return filtered;
  } catch (err) {
    console.warn(`  [Apify] Skipped: ${err.message}`);
    return [];
  }
}

// ---------- Stage 2: Reoon Free API Email Verification (20/day free refill) ----------

async function verifyEmailsWithReoon(reoonKey, emails, offline) {
  const cache = readJsonSafe(VERIFIED_CACHE_JSON, {});
  if (offline || !reoonKey) return cache;

  let checksDone = 0;
  const maxChecks = 18;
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

// ---------- Stage 3: Optional Gemini 3.5 Flash-Lite Bug Polisher ----------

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
  const footer = buildCanSpamFooter();
  const touch2 = `${hi} following up once in case you were out on jobs. The reason I flagged ${co} is that ${bug}, and phone visitors searching ${city} usually tap the next listing in a few seconds. Happy to send over a quick mockup link if you want to see it.

Emeka${footer}`;

  const touch3 = `${hi} I already sketched a cleaner mobile version for ${co} showing how the top screen and call button could look on a phone. Want me to drop the link here? Totally fine if you're happy with the current site.

Emeka${footer}`;

  const touch4 = `${hi} no worries at all if updating the website is not on your list right now. I'll leave you to it and won't keep following up. Hope the rest of the month treats you well.

Emeka${footer}`;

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
  const weekNum = getIsoWeekNumber();
  const cityArg = String(args.city || WEEKLY_METROS[weekNum % WEEKLY_METROS.length]);
  const tradeArg = String(args.trade || WEEKLY_TRADES[weekNum % WEEKLY_TRADES.length]);
  const maxLeads = Math.min(25, Math.max(5, Number(args["max-leads"] || 20)));
  const activeSlots = parseActiveSlots(args.slots);

  const serperKey = offline ? "" : process.env.SERPER_API_KEY || "";
  const apifyToken = offline ? "" : process.env.APIFY_TOKEN || "";
  const reoonKey = offline ? "" : process.env.REOON_API_KEY || "";
  const geminiKey = offline ? "" : process.env.GEMINI_API_KEY || "";

  console.log(
    `\n=== Fieldward £0/mo Outreach Pipeline (${offline ? "OFFLINE" : "CLOUD"} | ${tradeArg} · ${cityArg} | slots=${activeSlots.join(",")}) ===`
  );

  const prospects = parseCsv(fs.readFileSync(PROSPECTS_CSV, "utf8"));
  const existingDomains = new Set(prospects.map((p) => rootDomain(p.current_url)).filter(Boolean));
  let csvDirty = false;

  // Stage 1A: Free API Discovery (Serper Google Ads + Apify Maps)
  let activeAdsDomains = new Set();
  if (!offline && serperKey) {
    activeAdsDomains = await fetchActiveGoogleAdsDomains(serperKey, tradeArg, cityArg);
  }
  if (!offline && apifyToken) {
    const [cityPart, statePart] = cityArg.split(",").map((s) => s.trim());
    const foundPlaces = await fetchApifyMapsLeads(apifyToken, tradeArg, cityArg, maxLeads);
    for (const place of foundPlaces) {
      const cleanUrl = stripUtmParams(place.website);
      const dom = rootDomain(cleanUrl);
      if (!dom || existingDomains.has(dom)) continue;
      existingDomains.add(dom);
      const slug = slugify(`${place.title}-${cityPart}`);
      const isAdSpender = activeAdsDomains.has(dom);
      prospects.push({
        slug,
        business_name: place.title,
        trade: normalizeTrade(tradeArg),
        city: cityPart || "Local",
        state: statePart || "US",
        current_url: cleanUrl,
        mobile_flaw: "Pending live 390x844 mobile audit",
        contact_email: "",
        fb_ig_url: "",
        preview_url: "",
        channel: "contact_form",
        status: "pending_audit",
        sent_date: "",
        followup_date: "",
        notes: `${place.totalScore || 4.8} stars / ${place.reviewsCount || 0} Google reviews${isAdSpender ? "; active Google Ads spender" : ""}`,
      });
      csvDirty = true;
    }
  }

  // Stage 1B: Automated Headless 390x844 Mobile Audit + /contact Email Scraper
  if (!offline) {
    const auditStats = await auditPendingLeads(prospects, { maxPerRun: 12 });
    if (auditStats.auditedCount > 0) csvDirty = true;
  }

  if (csvDirty) {
    writeProspectsCsv(prospects, PROSPECTS_CSV);
    console.log(`  [CSV] Saved updated ${PROSPECTS_CSV}`);
  }

  // Stage 2: Build DynamicPreviewProfile[] for every non-skipped, non-demo row
  const dynamicProfiles = prospects
    .filter(
      (p) =>
        p.slug &&
        !p.slug.startsWith("demo-") &&
        p.status !== "demo" &&
        !String(p.status || "").startsWith("skipped_")
    )
    .map(buildDynamicProfile);

  fs.mkdirSync(path.dirname(GENERATED_PROSPECTS_JSON), { recursive: true });
  fs.writeFileSync(
    GENERATED_PROSPECTS_JSON,
    `${JSON.stringify(dynamicProfiles, null, 2)}\n`,
    "utf8"
  );

  // Stage 3: Verify queued emails via Reoon Free API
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

  // Stage 4: Build clean drip-queue.json preserving existing active sender_slot assignments
  // (prevents duplicate Touch 1 sends if a lead already started in Slot 1 or Slot 2!)
  const prevQueue = readJsonSafe(DRIP_QUEUE_JSON, { leads: [] });
  const prevSlotBySlug = new Map();
  for (const prev of prevQueue.leads || []) {
    if (prev && prev.slug && activeSlots.includes(Number(prev.sender_slot))) {
      prevSlotBySlug.set(prev.slug, Number(prev.sender_slot));
    }
  }
  const slotLoad = {};
  for (const s of activeSlots) slotLoad[s] = 0;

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

    let assignedSlot = prevSlotBySlug.get(p.slug);
    if (!assignedSlot) {
      // Pick the least-loaded active slot for brand-new or retired-slot leads
      assignedSlot = activeSlots[0];
      for (const s of activeSlots) {
        if (slotLoad[s] < slotLoad[assignedSlot]) assignedSlot = s;
      }
    }
    slotLoad[assignedSlot] = (slotLoad[assignedSlot] || 0) + 1;

    dripLeads.push({
      slug: p.slug,
      sender_slot: assignedSlot,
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

  const slotCounts = { 1: 0, 2: 0, 3: 0 };
  for (const l of dripLeads) {
    slotCounts[l.sender_slot] = (slotCounts[l.sender_slot] || 0) + 1;
  }

  const dripPayload = {
    generated_at: new Date().toISOString(),
    active_slots: activeSlots,
    total_leads: dripLeads.length,
    slot_counts: slotCounts,
    leads: dripLeads,
  };

  fs.mkdirSync(path.dirname(DRIP_QUEUE_JSON), { recursive: true });
  fs.writeFileSync(DRIP_QUEUE_JSON, `${JSON.stringify(dripPayload, null, 2)}\n`, "utf8");

  // Stage 5: Build Top-10 High-Urgency Contact-Form Queue
  const formCandidates = prospects
    .filter(
      (p) =>
        p.status === "ready_form" ||
        (p.status === "ready_dm" && !p.contact_email)
    )
    .sort((a, b) => {
      const score = (r) => {
        if (/HTTP\s*500|WordPress critical error|broken error page/i.test(r.mobile_flaw || "")) return 100;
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
    `Generated: \`${new Date().toISOString().slice(0, 10)}\` · Target time: **<10 min/week** while your outreach Gmail accounts ramp up.`,
    "",
    "Why these convert fast: **5% to 15%+ reply rate** with zero email-domain warmup needed, because owners read contact-form alerts like customer leads.",
    "",
  ];

  formCandidates.forEach((row, idx) => {
    const msg = buildContactFormMessage(row);
    const previewUrl = `${BASE_PREVIEW_HOST}/preview/${row.slug}`;
    const urgency = /HTTP\s*500|critical error|broken error page/i.test(row.mobile_flaw || "")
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

  // Stage 5b: Build Meta-Safe Facebook-First Social DM Queue (4-5 DMs/day cap, zero links in DM #1)
  const socialRows = [];
  const seenSocialUrls = new Set();
  for (const row of prospects) {
    const status = String(row.status || "").toLowerCase();
    if (
      status.startsWith("skipped_") ||
      ["dead", "replied", "paid", "do_not_contact", "dm_sent", "demo"].includes(status)
    ) {
      continue;
    }
    if (CONFIRMED_SENT_SOCIAL_SLUGS.has(row.slug)) continue;
    const social = normalizeSocialProfile(row.fb_ig_url);
    if (!social) continue;
    const normKey = social.profileUrl.toLowerCase();
    if (seenSocialUrls.has(normKey)) continue;
    seenSocialUrls.add(normKey);

    const hasEmail = Boolean(row.contact_email && row.contact_email.includes("@"));
    const isBounced = status === "bounced";
    let tier = "tier_3_ig_warm";
    let score = 30;
    if (social.channel === "facebook" && (!hasEmail || isBounced || status === "ready_dm")) {
      tier = "tier_1_fb_no_email";
      score = 100;
      if (/HTTP\s*500|critical error|broken error page/i.test(row.mobile_flaw || "")) score += 25;
      else if (isBounced) score += 15;
      else if (/high severity/i.test(row.notes || "")) score += 10;
    } else if (social.channel === "facebook") {
      tier = "tier_2_fb_double_tap";
      score = 60;
      if (/high severity/i.test(row.notes || "")) score += 10;
    } else {
      tier = "tier_3_ig_warm";
      score = hasEmail ? 25 : 40;
    }

    socialRows.push({ row, social, tier, score });
  }

  socialRows.sort((a, b) => b.score - a.score);

  const socialLeads = [];
  const channelCounts = { facebook: 0, instagram: 0 };
  const tierCounts = { tier_1_fb_no_email: 0, tier_2_fb_double_tap: 0, tier_3_ig_warm: 0 };
  let socialLintFailures = 0;

  for (let i = 0; i < socialRows.length; i += 1) {
    const { row, social, tier, score } = socialRows[i];
    const copy = buildSocialDmCopy(row, i, social.channel, tier);
    if (/https?:\/\/|www\./i.test(copy.dm_1)) {
      console.error(`  [LINT FAIL] ${row.slug} dm_1 contains a URL: ${copy.dm_1}`);
      socialLintFailures += 1;
    }
    if (!lintHumanCopy(row.slug, "social-dm1", "dm", copy.dm_1)) socialLintFailures += 1;
    if (!copy.dm_2_on_reply.includes(copy.preview_url)) {
      console.error(`  [LINT FAIL] ${row.slug} dm_2_on_reply missing preview URL`);
      socialLintFailures += 1;
    }
    if (!lintHumanCopy(row.slug, "social-dm2", "dm", copy.dm_2_on_reply.replace(copy.preview_url, "this link"))) {
      socialLintFailures += 1;
    }
    if (copy.dm_bump_day_5 && !lintHumanCopy(row.slug, "social-bump", "dm", copy.dm_bump_day_5)) {
      socialLintFailures += 1;
    }

    channelCounts[social.channel] += 1;
    tierCounts[tier] += 1;
    const batchDay = Math.floor(i / 5) + 1;
    const tz = inferTimezone(row.state, row.city);
    const sendWindow =
      tz === "America/Chicago"
        ? "11:00-11:15 PM UK (5:00 PM US Central sofa-scroll window) or 1:30-1:45 PM UK"
        : tz === "America/Denver" || tz === "America/Phoenix"
          ? "12:00-12:15 AM UK (5:00 PM US Mountain) or 2:30-2:45 PM UK"
          : "10:00-10:15 PM UK (5:00 PM US East sofa-scroll window) or 12:30-12:45 PM UK";

    socialLeads.push({
      slug: row.slug,
      batch_day: batchDay,
      priority_score: score,
      channel: social.channel,
      tier,
      company: cleanCompany(row.business_name),
      trade: normalizeTrade(row.trade),
      city: row.city,
      state: row.state,
      timezone: tz,
      send_window_uk: sendWindow,
      profile_url: social.profileUrl,
      messenger_url: social.messengerUrl,
      preview_url: copy.preview_url,
      email_status: row.status || "",
      has_email: Boolean(row.contact_email && row.contact_email.includes("@")),
      custom_bug: copy.bug,
      warmup_cue:
        social.channel === "facebook"
          ? "Like their newest real job photo before opening Messenger (zero spam flags)."
          : "View Story + leave 1 short real comment on a job photo before DMing.",
      dm_1: copy.dm_1,
      dm_2_on_reply: copy.dm_2_on_reply,
      dm_bump_day_5: copy.dm_bump_day_5,
    });
  }

  if (socialLintFailures > 0) {
    throw new Error(`Aborted: ${socialLintFailures} Anti-AI / zero-link lint failures in social-dm-queue.`);
  }

  const socialPayload = {
    generated_at: new Date().toISOString(),
    daily_cap: 5,
    total_leads: socialLeads.length,
    channel_counts: channelCounts,
    tier_counts: tierCounts,
    leads: socialLeads,
  };

  fs.writeFileSync(SOCIAL_DM_QUEUE_JSON, `${JSON.stringify(socialPayload, null, 2)}\n`, "utf8");

  const socialMdLines = [
    "# Meta-Safe Social DM Queue (Facebook-First, 5 DMs/Day Cap)",
    "",
    `Generated: \`${new Date().toISOString().slice(0, 10)}\` · Total queued: **${socialLeads.length}** (**${channelCounts.facebook} Facebook** · **${channelCounts.instagram} Instagram**)`,
    "",
    `- **Tier 1 (FB Page, no email / bounced email — priority):** ${tierCounts.tier_1_fb_no_email}`,
    `- **Tier 2 (FB Page double-tap for email non-repliers only):** ${tierCounts.tier_2_fb_double_tap}`,
    `- **Tier 3 (Instagram warm DM):** ${tierCounts.tier_3_ig_warm}`,
    "",
    "Rules: **Max 5 DMs/day**, spaced ~5 min apart, **0 links in DM #1**, and skip anyone who already replied by email. Send the **DM #2 preview link** only after they reply.",
    "",
  ];

  let lastBatch = 0;
  for (const lead of socialLeads) {
    if (lead.batch_day !== lastBatch) {
      lastBatch = lead.batch_day;
      socialMdLines.push(`## Batch Day ${lead.batch_day} (${lead.send_window_uk})`, "");
    }
    const tierLabel =
      lead.tier === "tier_1_fb_no_email"
        ? "TIER 1 · FB NO-EMAIL"
        : lead.tier === "tier_2_fb_double_tap"
          ? "TIER 2 · FB DOUBLE-TAP"
          : "TIER 3 · IG WARM";
    socialMdLines.push(
      `### ${lead.company} (${lead.city}, ${lead.state}) · ${tierLabel}`,
      `- **1-Tap Message:** ${lead.messenger_url} *(Profile: ${lead.profile_url})*`,
      `- **Warm-Up (10s):** ${lead.warmup_cue}`,
      `- **Detected Bug:** ${lead.custom_bug}`,
      `- **DM #1 (Zero Links):**`,
      "```text",
      lead.dm_1,
      "```",
      `- **DM #2 (Send ONLY After Reply):**`,
      "```text",
      lead.dm_2_on_reply,
      "```"
    );
    if (lead.dm_bump_day_5) {
      socialMdLines.push(
        `- **Day-5 Bump (1 Max, If No Reply):**`,
        "```text",
        lead.dm_bump_day_5,
        "```"
      );
    }
    socialMdLines.push("");
  }

  fs.writeFileSync(SOCIAL_DM_QUEUE_MD, `${socialMdLines.join("\n")}\n`, "utf8");

  // Stage 6: Regenerate clean hunter-batch-02.csv
  execFileSync(process.execPath, [path.join(ROOT, "scripts", "export-hunter-csv.mjs")], {
    stdio: "inherit",
  });

  console.log("Pipeline summary:");
  console.log(`  generated-prospects.json : ${dynamicProfiles.length} profiles`);
  console.log(
    `  drip-queue.json          : ${dripLeads.length} leads (active slots ${activeSlots.join(",")}: ${JSON.stringify(slotCounts)})`
  );
  console.log(`  contact-form-queue.md    : ${formCandidates.length} urgent leads`);
  console.log(
    `  social-dm-queue.json     : ${socialLeads.length} leads (FB=${channelCounts.facebook}, IG=${channelCounts.instagram}, T1=${tierCounts.tier_1_fb_no_email})`
  );
  console.log("  Lint status              : PASS (0 em dashes, 0 clichés, 0 dev jargon, 0 truncations, 0 links in DM #1)\n");
}

main().catch((err) => {
  console.error(`\n[outreach-pipeline] ERROR: ${err.message}\n`);
  process.exit(1);
});
