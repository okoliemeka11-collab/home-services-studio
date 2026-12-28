import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PROSPECTS_CSV = path.join(ROOT, "ops", "prospects.csv");
const DEFAULT_MANIFEST =
  "C:\\Users\\ookol\\.gemini\\antigravity\\brain\\15231b7b-8414-4822-8e68-590b785bed41\\scratch\\drafts-batch02\\manifest.json";

const EASTERN_STATES = new Set([
  "CT", "DE", "FL", "GA", "IN", "KY", "MA", "MD", "ME", "MI", "NC", "NH", "NJ",
  "NY", "OH", "PA", "RI", "SC", "TN", "VA", "VT", "WV",
]);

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
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function rootDomain(urlStr) {
  try {
    const u = new URL(urlStr);
    return u.hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return String(urlStr || "").toLowerCase();
  }
}

function inferFirstName(notes, company) {
  const m = String(notes || "").match(
    /\b(?:Owner|Co-Owner|Founder|President|CEO|contact)\s+([A-Z][a-z]+)\b/
  );
  if (m && !["Licensed", "Family", "Master"].includes(m[1])) return m[1];
  const short = String(company || "").split(/\s+/)[0] || "team";
  return `${short} team`;
}

function shortBugSummary(mobileFlaw) {
  const clean = String(mobileFlaw || "")
    .replace(/at 390x844,?\s*/gi, "")
    .replace(/\s+/g, " ")
    .trim();
  const firstClause = clean.split(/;|,\s*and\s+/i)[0].trim();
  if (firstClause.length <= 92) return firstClause.replace(/\.$/, "");
  return `${firstClause.slice(0, 89).replace(/[\s,.;:-]+$/, "")}...`;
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
    .replace(/["%<>|]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function buildControlCopy(p, manifestEntry) {
  if (manifestEntry) {
    return {
      subject: sanitizeSubject(manifestEntry.subject),
      body: manifestEntry.body.trim(),
    };
  }
  const firstName = inferFirstName(p.notes, p.business_name);
  const greeting = firstName.endsWith("team") ? `Hi ${firstName},` : `Hi ${firstName},`;
  const bug = shortBugSummary(p.mobile_flaw);
  const shortCo = p.business_name.replace(/\s+(LLC|Inc\.?|Co\.?|Company)$/i, "").trim();
  return {
    subject: sanitizeSubject(`quick note on ${shortCo} mobile site`),
    body: `${greeting}

Checked ${shortCo} on my phone — ${bug.charAt(0).toLowerCase()}${bug.slice(1)}, which costs urgent ${p.trade} calls.

No charge to look — mind if I send a cleaner mobile preview over?

Best,
Emeka`,
  };
}

function buildChallengerCopy(p, manifestEntry) {
  // Experiment #1 Challenger (30%): 3-Second Google Maps Bounce Angle
  const firstName = inferFirstName(p.notes, p.business_name);
  const shortCo = p.business_name.replace(/\s+(LLC|Inc\.?|Co\.?|Company)$/i, "").trim();
  const baseBug = shortBugSummary(p.mobile_flaw)
    .replace(/^Severe\s+/i, "")
    .replace(/\(.*?\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const bugLower = `${baseBug.charAt(0).toLowerCase()}${baseBug.slice(1)}`;
  const rawCity = String(p.city || "").split(",")[0].trim() || "local";

  // Keep strictly under 55 words, zero URLs, plain text
  const body = `Hi ${firstName},

Quick heads-up on phones: ${bugLower}.

When ${rawCity} homeowners tap Google Maps on a phone, they call the next shop in 3 seconds if the top screen breaks.

Already mocked up a cleaner version — mind if I send the free preview over?

Best,
Emeka`;

  const origWords = body.trim().split(/\s+/).length;
  if (origWords > 55) {
    return {
      subject: sanitizeSubject(`3-second mobile test on ${shortCo}`),
      body: `Hi ${firstName},

When ${rawCity} homeowners tap Google Maps on a phone, they call the next shop in 3 seconds if the top screen breaks.

Spotted an issue on ${shortCo}'s mobile view. Already mocked up a cleaner version — mind if I send the free preview over?

Best,
Emeka`,
      baseSubject: manifestEntry?.subject || "",
    };
  }
  return {
    subject: sanitizeSubject(`3-second mobile test on ${shortCo}`),
    body,
    baseSubject: manifestEntry?.subject || "",
  };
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
  let manifestMap = new Map();
  if (fs.existsSync(DEFAULT_MANIFEST)) {
    const manifest = JSON.parse(fs.readFileSync(DEFAULT_MANIFEST, "utf8"));
    manifestMap = new Map(manifest.map((m) => [m.slug, m]));
  }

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

  // Deterministic ~70/30 split across eligible rows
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
  let validationFailures = 0;

  eligible.forEach((p, idx) => {
    const variant = challengerIdx.has(idx) ? "challenger" : "control";
    const manifestEntry = manifestMap.get(p.slug);
    const copy =
      variant === "challenger"
        ? buildChallengerCopy(p, manifestEntry)
        : buildControlCopy(p, manifestEntry);

    const words = copy.body.trim().split(/\s+/).length;
    const hasUrl = /https?:\/\/|www\./i.test(copy.body);
    const badSubject = /["%<>|&]/.test(copy.subject);
    if (words < 28 || words > 55 || hasUrl || badSubject) {
      validationFailures += 1;
      console.error(
        `FAIL ${p.slug} (${variant}): words=${words} hasUrl=${hasUrl} badSubject=${badSubject}`
      );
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
      shortBugSummary(p.mobile_flaw),
      inferTimezone(p.state, p.city),
      variant,
    ];
    outputLines.push(rowVals.map(csvEscape).join(","));
  });

  if (validationFailures > 0) {
    throw new Error(`Export aborted: ${validationFailures} validation failures.`);
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${outputLines.join("\n")}\n`, "utf8");

  console.log(`\nHunter CSV exported: ${outPath}`);
  console.log(
    `  Rows: ${eligible.length} | control: ${controlCount} (${Math.round(
      (controlCount / eligible.length) * 100
    )}%) | challenger: ${actualChallengerCount} (${Math.round(
      (actualChallengerCount / eligible.length) * 100
    )}%)\n`
  );
}

try {
  main();
} catch (err) {
  console.error(`\n[export-hunter-csv] ERROR: ${err.message}\n`);
  process.exit(1);
}
