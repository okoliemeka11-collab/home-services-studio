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

function parseArgs(argv) {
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

function parseCsv(raw) {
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

function csvEscape(val) {
  const s = String(val ?? "");
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function rootDomain(urlStr) {
  try {
    return new URL(urlStr).hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return String(urlStr || "").toLowerCase();
  }
}

function inferFirstName(notes, company) {
  const m = String(notes || "").match(
    /\b(?:Owner|Co-Owner|Founder|President|CEO|contact)\s+([A-Z][a-z]+)\b/
  );
  if (m && !["Licensed", "Family", "Master", "Roofing"].includes(m[1])) return m[1];
  const short = String(company || "").split(/\s+/)[0] || "there";
  if (/^1st|^4\b|^ALL$/i.test(short)) return "team";
  return `${short} team`;
}

function cleanCompany(company) {
  return String(company || "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/,?\s+(LLC|Inc\.?|Co\.?|Company)$/i, "")
    .trim();
}

function cleanNaturalBug(mobileFlaw) {
  // Produce a crisp, readable lowercase phrase that fits smoothly inside natural prose.
  const raw = String(mobileFlaw || "")
    .replace(/\bat 390x844,?\s*/gi, "")
    .replace(/\b390x844\s*/gi, "phone ")
    .replace(/\((?!\d{3}\))[^)]*\)/g, "") // preserve area codes like (727), strip parenthetical notes
    .replace(/\s+/g, " ")
    .trim();

  // Take first clean clause before ";", ", and ", or " while "
  const clause = raw
    .split(/;|,\s+and\s+|\s+while\s+|\.\s+/i)[0]
    .replace(/[.,;:\s]+$/, "")
    .replace(/^the\s+/i, "")
    .replace(/^severe\s+/i, "")
    .replace(/^unresponsive\s+/i, "")
    .replace(/^desktop-only\s+/i, "")
    .replace(/^oversized\s+/i, "tall ")
    .replace(/\bviewport\b/gi, "screen")
    .replace(/\bH1\b/g, "headline")
    .replace(/\bCTAs?\b/gi, "button")
    .replace(/\btel:\s*links?\b/gi, "phone link")
    .trim();

  // Ensure lowercase opening unless starts with acronym/digit
  const normalized = /^[A-Z][a-z]/.test(clause)
    ? `${clause.charAt(0).toLowerCase()}${clause.slice(1)}`
    : clause;

  // Avoid cutting mid-phrase — if longer than 82 chars, trim cleanly at word boundary
  if (normalized.length <= 82) return normalized;
  const trimmed = normalized.slice(0, 82);
  const lastSpace = trimmed.lastIndexOf(" ");
  return lastSpace > 40 ? trimmed.slice(0, lastSpace).replace(/[,;:\s]+$/, "") : trimmed;
}

function inferTimezone(state, city) {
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

function sanitizeSubject(s) {
  return String(s || "")
    .replace(/&/g, "and")
    .replace(/["%<>|—]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

const CONTROL_OPENERS = [
  (co) => `I pulled up ${co} on my phone earlier and noticed something small.`,
  (co) => `Opened ${co} on my phone today and caught a quick snag.`,
  (co) => `Quick heads up after checking ${co} on mobile.`,
  (co) => `Looked at ${co} on my phone just now and spotted an issue.`,
];

function buildControlCopy(p, idx) {
  // CONTROL (70%): Human Peer Observation + Casual Low-Pressure Mockup Offer
  const firstName = inferFirstName(p.notes, p.business_name);
  const co = cleanCompany(p.business_name);
  const bug = cleanNaturalBug(p.mobile_flaw);
  const opener = CONTROL_OPENERS[idx % CONTROL_OPENERS.length](co);
  const city = String(p.city || "").split(",")[0].trim() || "local";

  const body = `Hi ${firstName},

${opener} Right now, ${bug}. That tends to make ${city} callers bounce.

Happy to send a quick mockup of how I'd clean it up. No pressure if you're already set.

Emeka`;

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
  };
}

function buildChallengerCopy(p, idx) {
  // CHALLENGER (30%): Pure Audit-Led Insight (NO mockup/website pitch in Touch 1!)
  const firstName = inferFirstName(p.notes, p.business_name);
  const co = cleanCompany(p.business_name);
  const bug = cleanNaturalBug(p.mobile_flaw);

  const body = `Hey ${firstName},

Tried checking ${co} on my phone earlier. Right now, ${bug}.

Not sure if someone already handles your site, so figured I'd mention it. Want me to send a quick screenshot of what I'm seeing?

Emeka`;

  const subjects = [
    `quick question about ${co} site`,
    `spotted this on ${co} mobile`,
  ];

  return {
    subject: sanitizeSubject(subjects[idx % subjects.length]),
    body,
    bug,
  };
}

function lintHumanCopy(slug, variant, subject, body) {
  const issues = [];
  const words = body.trim().split(/\s+/).length;
  if (words < 28 || words > 65) issues.push(`words=${words}`);
  if (/https?:\/\/|www\./i.test(body)) issues.push("contains_url");
  if (/["%<>|&—]/.test(subject)) issues.push(`bad_subject=${subject}`);
  for (const re of BANNED_AI_PATTERNS) {
    if (re.test(body) || re.test(subject)) {
      issues.push(`banned_pattern=${re}`);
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
    const copy =
      variant === "challenger"
        ? buildChallengerCopy(p, idx)
        : buildControlCopy(p, idx);

    if (!lintHumanCopy(p.slug, variant, copy.subject, copy.body)) {
      failures += 1;
    }

    if (variant === "challenger") actualChallengerCount += 1;
    else controlCount += 1;

    const rowVals = [
      p.contact_email.trim(),
      inferFirstName(p.notes, p.business_name),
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
    throw new Error(`Export aborted: ${failures} Anti-AI / copy lint failures.`);
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${outputLines.join("\n")}\n`, "utf8");

  console.log(`\nHuman-linted Hunter CSV exported: ${outPath}`);
  console.log(
    `  Rows: ${eligible.length} | control: ${controlCount} | challenger: ${actualChallengerCount} | em dashes: 0 | AI clichés: 0\n`
  );
}

try {
  main();
} catch (err) {
  console.error(`\n[export-hunter-csv] ERROR: ${err.message}\n`);
  process.exit(1);
}
