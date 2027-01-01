import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { csvEscape, isGatekeeperEmail, parseArgs, parseCsv, rootDomain } from "./export-hunter-csv.mjs";

const ROOT = process.cwd();
const PROSPECTS_CSV = path.join(ROOT, "ops", "prospects.csv");

const MOBILE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";

const JUNK_EMAIL_DOMAINS = [
  "wixpress.com",
  "sentry.io",
  "sentry-next.wixpress.com",
  "example.com",
  "domain.com",
  "yourdomain.com",
  "email.com",
  "wordpress.org",
  "wordpress.com",
  "godaddy.com",
  "squarespace.com",
  "cloudflare.com",
  "google.com",
  "googleapis.com",
  "gstatic.com",
  "facebook.com",
  "instagram.com",
  "schema.org",
  "w3.org",
  "mysite.com",
  "company.com",
  "johndoe.com",
  "test.com",
  "latofonts.com",
  "fonts.com",
  "typekit.net",
  "yelp.com",
  "bbb.org",
  "angi.com",
  "homeadvisor.com",
  "thumbtack.com",
  "servicetitan.com",
  "jobber.com",
  "housecallpro.com",
  "podium.com",
  "scorpion.co",
];

const JUNK_EMAIL_LOCAL_RE =
  /^(?:noreply|no-reply|donotreply|do-not-reply|mailer-daemon|postmaster|abuse|privacy|legal|dmca|webmaster|root|devnull|user|name|yourname|placeholder|test|example|email)$/i;

export function stripUtmParams(urlStr) {
  try {
    const u = new URL(String(urlStr || "").trim());
    const toDelete = [];
    for (const k of u.searchParams.keys()) {
      if (/^(?:utm_|fbclid|gclid|msclkid|mc_eid|ref_src)/i.test(k)) {
        toDelete.push(k);
      }
    }
    toDelete.forEach((k) => u.searchParams.delete(k));
    return u.toString();
  } catch {
    return String(urlStr || "").trim();
  }
}

export function findChromeBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium-browser",
    "/usr/bin/chromium",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  ].filter(Boolean);

  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  return null;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      srv.close(() => resolve(addr.port));
    });
    srv.on("error", reject);
  });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export function extractValidEmailsFromHtml(html, siteDomain = "") {
  if (!html) return [];
  const text = String(html)
    .replace(/\\u003c/gi, "<")
    .replace(/\\u003e/gi, ">")
    .replace(/&#64;|&#x40;/gi, "@")
    .replace(/&nbsp;/gi, " ")
    .replace(/mailto:\s*(?:%20)+/gi, "mailto:");

  const raw = new Set();
  const mailtoRe = /mailto:\s*(?:%20)*([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,24})/gi;
  let m;
  while ((m = mailtoRe.exec(text)) !== null) {
    raw.add(m[1].replace(/^%20+/i, "").trim().toLowerCase());
  }
  const emailRe = /\b([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,24})\b/g;
  while ((m = emailRe.exec(text)) !== null) {
    raw.add(m[1].toLowerCase());
  }

  const valid = [];
  for (const e of raw) {
    if (/\.(?:png|jpg|jpeg|gif|svg|webp|ico|css|js|woff2?|ttf|eot|pdf|mp4)$/i.test(e)) continue;
    if (/@2x|@3x|\d{3,}x\d{3,}/i.test(e)) continue;
    const [local, dom] = e.split("@");
    if (!local || !dom || local.length < 2 || local.length > 48) continue;
    if (JUNK_EMAIL_LOCAL_RE.test(local)) continue;
    if (JUNK_EMAIL_DOMAINS.some((j) => dom === j || dom.endsWith(`.${j}`))) continue;
    if (/^[0-9a-f]{16,}$/i.test(local)) continue;
    valid.push(e);
  }

  // Sort: prefer owner-direct on same domain > generic on same domain > owner-direct gmail/yahoo > generic external
  const root = String(siteDomain || "").replace(/^www\./i, "").toLowerCase();
  const score = (e) => {
    const dom = e.split("@")[1] || "";
    const sameDomain = root && (dom === root || dom.endsWith(`.${root}`));
    const gate = isGatekeeperEmail(e);
    if (sameDomain && !gate) return 100;
    if (sameDomain && gate) return 80;
    if (!gate && /(?:gmail|yahoo|outlook|hotmail|aol|icloud)\.com$/i.test(dom)) return 65;
    if (!gate) return 50;
    return 30;
  };
  return valid.sort((a, b) => score(b) - score(a));
}

function extractPhoneFromHtml(html) {
  if (!html) return "";
  const telMatch = String(html).match(/tel:([^"'<>?\s]+)/i);
  if (telMatch) {
    const digits = telMatch[1].replace(/\D/g, "").slice(-10);
    if (digits.length === 10) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
  }
  const bodyMatch = String(html).match(/\(?\b([2-9]\d{2})\)?[-.\s]+(\d{3})[-.\s]+(\d{4})\b/);
  if (bodyMatch) return `(${bodyMatch[1]}) ${bodyMatch[2]}-${bodyMatch[3]}`;
  return "";
}

export function extractSocialFromHtml(html) {
  if (!html) return "";
  const input = String(html);
  const badFbRe =
    /(?:sharer|share\.php|\/share\/|\/tr(?:\b|\/|\?)|\/plugins|\/dialog|\/policy|\/2008|\/wix(?:\b|\/)|\/squarespace|\/wordpress|\/godaddy|\/events|\/groups|\/watch|\/marketplace|\/hashtag|\/login|\/help|\/privacy|\/terms)/i;
  const badIgRe =
    /(?:\/p\/|\/reel\/|\/explore|\/accounts|\/stories\/|\/share\/|\/wix(?:\b|\/)|\/squarespace|\/wordpress|\/godaddy)/i;

  const fbRe = /https?:\/\/(?:www\.|m\.)?facebook\.com\/[a-zA-Z0-9._\-/?=&]+/gi;
  let m;
  while ((m = fbRe.exec(input)) !== null) {
    const raw = m[0].replace(/["'<>)\],;]+$/, "");
    if (badFbRe.test(raw)) continue;
    try {
      const u = new URL(raw);
      if (u.pathname === "/" || u.pathname.length < 3) continue;
      if (/^\/profile\.php$/i.test(u.pathname)) {
        const id = u.searchParams.get("id");
        if (id) return `https://www.facebook.com/profile.php?id=${id}`;
        continue;
      }
      const cleanPath = u.pathname.replace(/\/+$/, "");
      if (cleanPath.length < 3) continue;
      return `https://www.facebook.com${cleanPath}`;
    } catch {
      continue;
    }
  }

  const igRe = /https?:\/\/(?:www\.)?instagram\.com\/[a-zA-Z0-9._\-/]+/gi;
  while ((m = igRe.exec(input)) !== null) {
    const raw = m[0].replace(/["'<>)\],;]+$/, "");
    if (badIgRe.test(raw)) continue;
    try {
      const u = new URL(raw);
      const cleanPath = u.pathname.replace(/\/+$/, "");
      if (cleanPath.length < 3 || cleanPath.split("/").filter(Boolean).length > 1) continue;
      return `https://www.instagram.com${cleanPath}`;
    } catch {
      continue;
    }
  }
  return "";
}

function extractOwnerHint(html) {
  const plain = String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
  const m = plain.match(
    /\b(?:Owner|Co-Owner|Founder|Founded by|President|Master Plumber)\s*(?::|is|-)?\s+([A-Z][a-z]{2,14}\s+[A-Z][a-z]{2,18})\b/
  );
  if (m && !/Our|Your|The|Team|Family|Serving|Licensed|Years|Call|Free|Click|Privacy/i.test(m[1])) {
    return m[1];
  }
  return "";
}

function extractContactPaths(html, baseUrl) {
  const candidates = new Set(["/contact", "/contact-us", "/about", "/about-us"]);
  const dom = rootDomain(baseUrl);
  const hrefRe = /href=["']([^"'#]+)["']/gi;
  let m;
  while ((m = hrefRe.exec(String(html || ""))) !== null) {
    const href = m[1].trim();
    if (!/(?:contact|about|team|our-story)/i.test(href)) continue;
    if (/^(?:mailto:|tel:|javascript:)/i.test(href)) continue;
    try {
      const resolved = new URL(href, baseUrl);
      if (rootDomain(resolved.href) === dom && /^https?:$/i.test(resolved.protocol)) {
        candidates.add(resolved.pathname);
      }
    } catch {
      // ignore invalid href
    }
  }
  return Array.from(candidates).slice(0, 4);
}

async function fetchWithTimeout(url, timeoutMs = 9000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: ctrl.signal,
      headers: {
        "User-Agent": MOBILE_UA,
        Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
      },
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, finalUrl: res.url, html: text };
  } catch (err) {
    return { ok: false, status: 0, finalUrl: url, html: "", error: err.message };
  } finally {
    clearTimeout(timer);
  }
}

async function crawlSiteContacts(baseUrl) {
  const dom = rootDomain(baseUrl);
  const home = await fetchWithTimeout(baseUrl, 9000);
  const allEmails = new Set(extractValidEmailsFromHtml(home.html, dom));
  let phone = extractPhoneFromHtml(home.html);
  let social = extractSocialFromHtml(home.html);
  let ownerHint = extractOwnerHint(home.html);

  const subPaths = extractContactPaths(home.html, home.finalUrl || baseUrl);
  for (const p of subPaths) {
    if (allEmails.size >= 3 && phone && ownerHint) break;
    try {
      const subUrl = new URL(p, home.finalUrl || baseUrl).href;
      const sub = await fetchWithTimeout(subUrl, 7000);
      if (!sub.ok || !sub.html) continue;
      for (const e of extractValidEmailsFromHtml(sub.html, dom)) allEmails.add(e);
      if (!phone) phone = extractPhoneFromHtml(sub.html);
      if (!social) social = extractSocialFromHtml(sub.html);
      if (!ownerHint) ownerHint = extractOwnerHint(sub.html);
    } catch {
      // skip unreachable subpage
    }
  }

  const sorted = extractValidEmailsFromHtml(Array.from(allEmails).join(" "), dom);
  return {
    home,
    email: sorted[0] || "",
    allEmails: sorted,
    phone,
    social,
    ownerHint,
  };
}

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 0;
    this.pending = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error("CDP ws timeout")), 8000);
      this.ws.addEventListener("open", () => {
        clearTimeout(t);
        resolve();
      });
      this.ws.addEventListener("error", (e) => {
        clearTimeout(t);
        reject(e);
      });
    });
    this.ws.addEventListener("message", (evt) => {
      try {
        const msg = JSON.parse(String(evt.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve, reject } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message || "CDP error"));
          else resolve(msg.result);
        }
      } catch {
        // ignore parse noise
      }
    });
  }

  send(method, params = {}, timeoutMs = 15000) {
    const id = (this.id += 1);
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout: ${method}`));
      }, timeoutMs);
      this.pending.set(id, {
        resolve: (v) => {
          clearTimeout(t);
          resolve(v);
        },
        reject: (e) => {
          clearTimeout(t);
          reject(e);
        },
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    try {
      this.ws?.close();
    } catch {
      // ignore
    }
  }
}

async function runBrowserMobileAudit(chromePath, url) {
  const port = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "fw-audit-"));
  const proc = spawn(
    chromePath,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--no-first-run",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let client = null;
  try {
    let targetWs = "";
    for (let i = 0; i < 20; i += 1) {
      await sleep(250);
      try {
        const res = await fetch(`http://127.0.0.1:${port}/json/list`);
        if (res.ok) {
          const targets = await res.json();
          const page = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
          if (page) {
            targetWs = page.webSocketDebuggerUrl;
            break;
          }
        }
      } catch {
        // retry
      }
    }
    if (!targetWs) return null;

    client = new CdpClient(targetWs);
    await client.connect();
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("Network.enable");
    await client.send("Network.setUserAgentOverride", { userAgent: MOBILE_UA });
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });

    const startMs = Date.now();
    await client.send("Page.navigate", { url }, 18000);
    await sleep(3200);
    const loadMs = Date.now() - startMs;

    const evalRes = await client.send(
      "Runtime.evaluate",
      {
        returnByValue: true,
        expression: `(() => {
          const vw = window.innerWidth || 390;
          const vh = window.innerHeight || 844;
          const scrollW = document.documentElement ? document.documentElement.scrollWidth : vw;
          const overflow = scrollW - vw;
          const header = document.querySelector('header, .site-header, #masthead');
          const headerH = header ? Math.round(header.getBoundingClientRect().height) : 0;
          const h1 = document.querySelector('h1');
          const h1Top = h1 ? Math.round(h1.getBoundingClientRect().top) : -1;
          const telLinks = Array.from(document.querySelectorAll('a[href^="tel:"]'));
          const topTel = telLinks.some((a) => {
            const r = a.getBoundingClientRect();
            return r.width > 10 && r.height > 10 && r.top < 860 && r.bottom > 0;
          });
          const bodyText = (document.body && document.body.innerText ? document.body.innerText : '').trim();
          let blockingOverlay = false;
          const allEls = document.querySelectorAll('div, section, aside');
          for (let i = 0; i < Math.min(allEls.length, 400); i += 1) {
            const el = allEls[i];
            const st = window.getComputedStyle(el);
            if (st.position !== 'fixed') continue;
            if (st.display === 'none' || st.visibility === 'hidden' || Number(st.opacity) < 0.2) continue;
            const r = el.getBoundingClientRect();
            const areaRatio = (r.width * r.height) / (vw * vh);
            if (areaRatio > 0.30 && Number(st.zIndex || 0) >= 10) {
              blockingOverlay = true;
              break;
            }
          }
          return {
            finalUrl: location.href,
            overflow,
            headerH,
            h1Top,
            hasTelAnywhere: telLinks.length > 0,
            topTel,
            blockingOverlay,
            textLen: bodyText.length,
            isHttpErrorText: /(?:critical error on this website|500 internal server error|404 not found|domain expired|parked domain)/i.test(bodyText.slice(0, 600))
          };
        })()`,
      },
      10000
    );

    const metrics = evalRes?.result?.value;
    if (!metrics) return null;
    return { ...metrics, loadMs };
  } catch {
    return null;
  } finally {
    client?.close();
    try {
      proc.kill("SIGKILL");
    } catch {
      // ignore
    }
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
}

export function classifyMobileFlaw(home, metrics) {
  if (!home || home.status === 0) {
    return "your website failed to load on mobile so callers cannot reach your services";
  }
  if (home.status >= 500 || metrics?.isHttpErrorText) {
    return "your site shows a broken error page instead of your phone number and services";
  }
  if (home.status >= 400) {
    return "your homepage returns an error page on phones so callers back out right away";
  }
  if (metrics) {
    if (metrics.overflow > 16) {
      return "the page scrolls sideways on phones and cuts off your headline and buttons";
    }
    if (metrics.blockingOverlay) {
      return "a large popup covers a big chunk of the phone screen right when someone visits";
    }
    if (!metrics.hasTelAnywhere) {
      return "none of the phone numbers on your mobile homepage are tap-to-call";
    }
    if (!metrics.topTel) {
      return "there is no tap-to-call phone button near the top of your mobile page";
    }
    if (metrics.headerH > 195 || (metrics.h1Top > 520 && metrics.h1Top < 2000)) {
      return "the tall mobile header pushes your main headline and call button down off the first screen";
    }
    if (metrics.loadMs > 9000) {
      return "the page takes several seconds to load on mobile so callers often tap the next company";
    }
    if (metrics.finalUrl && /^http:\/\//i.test(metrics.finalUrl)) {
      return "the site loads over an unencrypted link so phones flag it as not secure";
    }
    return ""; // Clean modern site!
  }

  // Fallback HTML-only check if Chrome binary unavailable
  const html = String(home.html || "");
  if (!/name=["']viewport["']/i.test(html)) {
    return "the page is missing mobile scaling so text looks tiny and hard to tap on phones";
  }
  if (!/href=["']tel:/i.test(html)) {
    return "none of the phone numbers on your mobile homepage are tap-to-call";
  }
  if (home.finalUrl && /^http:\/\//i.test(home.finalUrl)) {
    return "the site loads over an unencrypted link so phones flag it as not secure";
  }
  return "";
}

export async function auditPendingLeads(prospects, opts = {}) {
  const maxPerRun = Math.min(20, Math.max(1, Number(opts.maxPerRun || 10)));
  const chromePath = opts.noBrowser ? null : findChromeBinary();
  console.log(
    `  [Audit] Chrome binary: ${chromePath || "unavailable (using HTML fetch fallback)"} | max/run: ${maxPerRun}`
  );

  let auditedCount = 0;
  let promotedEmail = 0;
  let promotedForm = 0;
  let skippedModern = 0;

  for (const row of prospects) {
    if (auditedCount >= maxPerRun) break;
    if (row.status !== "pending_audit") continue;

    row.current_url = stripUtmParams(row.current_url);
    if (!row.current_url || !/^https?:\/\//i.test(row.current_url)) {
      row.status = "skipped_no_url";
      continue;
    }

    auditedCount += 1;
    console.log(`  [Audit] (${auditedCount}/${maxPerRun}) ${row.business_name} -> ${row.current_url}`);
    const crawl = await crawlSiteContacts(row.current_url);
    const metrics = chromePath ? await runBrowserMobileAudit(chromePath, row.current_url) : null;
    const flaw = classifyMobileFlaw(crawl.home, metrics);

    if (crawl.social && !row.fb_ig_url) row.fb_ig_url = crawl.social;
    if (crawl.ownerHint && !/owner|founder|president/i.test(row.notes || "")) {
      row.notes = `${row.notes ? `${row.notes}; ` : ""}Owner ${crawl.ownerHint}`;
    }
    if (crawl.phone && !/\(\d{3}\)\s*\d{3}-\d{4}/.test(row.notes || "")) {
      row.notes = `${row.notes ? `${row.notes}; ` : ""}Phone ${crawl.phone}`;
    }

    if (!flaw) {
      row.status = "skipped_modern_site";
      row.mobile_flaw = "Passed automated 390x844 mobile check";
      skippedModern += 1;
      console.log(`          -> skipped_modern_site (email found: ${crawl.email || "none"})`);
      continue;
    }

    row.mobile_flaw = flaw;
    if (crawl.email) {
      row.contact_email = crawl.email;
      row.channel = "gmail_draft";
      row.status = "ready_email";
      promotedEmail += 1;
      console.log(`          -> ready_email (${crawl.email}) | flaw: ${flaw}`);
    } else {
      row.channel = "contact_form";
      row.status = "ready_form";
      promotedForm += 1;
      console.log(`          -> ready_form | flaw: ${flaw}`);
    }
  }

  console.log(
    `  [Audit] Done: ${auditedCount} audited | ${promotedEmail} ready_email | ${promotedForm} ready_form | ${skippedModern} skipped_modern_site`
  );
  return { auditedCount, promotedEmail, promotedForm, skippedModern };
}

export function writeProspectsCsv(prospects, filePath = PROSPECTS_CSV) {
  if (!prospects.length) return;
  const headers = Object.keys(prospects[0]);
  const lines = [headers.join(",")];
  for (const row of prospects) {
    lines.push(headers.map((h) => csvEscape(row[h] ?? "")).join(","));
  }
  fs.writeFileSync(filePath, `${lines.join("\n")}\n`, "utf8");
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) ===
    path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));

if (isDirectRun) {
  (async () => {
    const args = parseArgs(process.argv.slice(2));
    const maxPerRun = Number(args.max || 10);
    const prospects = parseCsv(fs.readFileSync(PROSPECTS_CSV, "utf8"));
    const stats = await auditPendingLeads(prospects, {
      maxPerRun,
      noBrowser: Boolean(args["no-browser"]),
    });
    if (stats.auditedCount > 0) {
      writeProspectsCsv(prospects, PROSPECTS_CSV);
      console.log(`Updated ${PROSPECTS_CSV}`);
    }
  })().catch((err) => {
    console.error(`\n[audit-pending-leads] ERROR: ${err.message}\n`);
    process.exit(1);
  });
}
