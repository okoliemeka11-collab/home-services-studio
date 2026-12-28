import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PROSPECTS_CSV = path.join(ROOT, "ops", "prospects.csv");
const BEFORE_DIR = path.join(ROOT, "ops", "screenshots", "before");
const COMPARE_DIR = path.join(ROOT, "ops", "screenshots", "before-after");

const MONDAY_SLUGS = [
  // Batch 1 (6 scheduled emails)
  "anthonys-air-cary",
  "american-heating-nashville",
  "4-square-roofing-hendersonville",
  "joe-b-sullivan-nashville",
  "hs-roofing-charlotte",
  "oakes-ac-raleigh",
  // Standalone Monday DMs (4)
  "boda-plumbing-charlotte",
  "advanced-comfort-raleigh",
  "michaels-plumbing-nashville",
  "haskins-heating-nashville",
];

const MOBILE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
    const key = token.slice(2);
    const next = argv[i + 1];
    if (!next || next.startsWith("--")) {
      args[key] = true;
    } else {
      args[key] = next;
      i += 1;
    }
  }
  return args;
}

function findBrowserExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    path.join(
      process.env.LOCALAPPDATA || "",
      "Google\\Chrome\\Application\\chrome.exe"
    ),
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].filter(Boolean);

  for (const exe of candidates) {
    if (fs.existsSync(exe)) return exe;
  }
  throw new Error(
    "No Chrome or Edge executable found. Set CHROME_PATH environment variable."
  );
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      const port = typeof addr === "object" && addr ? addr.port : 0;
      server.close(() => resolve(port));
    });
  });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function xmlEscape(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapText(text, maxChars = 46, maxLines = 2) {
  const cleaned = String(text || "").replace(/\s+/g, " ").trim();
  if (!cleaned) return [];
  const words = cleaned.split(" ");
  const lines = [];
  let current = "";
  let truncated = false;

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (lines.length === maxLines - 1) {
        truncated = true;
        break;
      }
      if (current) lines.push(current);
      current =
        word.length > maxChars ? `${word.slice(0, maxChars - 1)}…` : word;
    }
  }
  if (current) lines.push(current);
  if (truncated && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] =
      last.length >= maxChars - 1
        ? `${last.slice(0, maxChars - 2).replace(/[\s,.;:!?-]+$/, "")}…`
        : `${last.replace(/[\s,.;:!?-]+$/, "")}…`;
  }
  return lines.slice(0, maxLines);
}

function parseCsvLine(line) {
  const fields = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"') {
        if (line[i + 1] === '"') {
          cur += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      fields.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  fields.push(cur);
  return fields;
}

function loadProspects() {
  if (!fs.existsSync(PROSPECTS_CSV)) return [];
  const raw = fs.readFileSync(PROSPECTS_CSV, "utf8").replace(/^\uFEFF/, "");
  const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const vals = parseCsvLine(line);
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h.trim()] = (vals[idx] ?? "").trim();
    });
    return obj;
  });
}

class CdpSession {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    await new Promise((resolve, reject) => {
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;
      const timer = setTimeout(() => {
        ws.close();
        reject(new Error("CDP WebSocket connect timeout"));
      }, 10000);

      ws.addEventListener("open", () => {
        clearTimeout(timer);
        resolve();
      });
      ws.addEventListener("error", (err) => {
        clearTimeout(timer);
        reject(err?.error || new Error("CDP WebSocket error"));
      });
      ws.addEventListener("message", (event) => {
        const msg = JSON.parse(String(event.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej, timer: t } = this.pending.get(
            msg.id
          );
          clearTimeout(t);
          this.pending.delete(msg.id);
          if (msg.error) {
            rej(new Error(`${msg.error.code}: ${msg.error.message}`));
          } else {
            res(msg.result);
          }
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const cb of [...this.listeners.get(msg.method)]) {
            cb(msg.params || {});
          }
        }
      });
    });
  }

  on(method, cb) {
    if (!this.listeners.has(method)) this.listeners.set(method, new Set());
    this.listeners.get(method).add(cb);
    return () => this.listeners.get(method)?.delete(cb);
  }

  send(method, params = {}, timeoutMs = 20000) {
    return new Promise((resolve, reject) => {
      const id = this.nextId;
      this.nextId += 1;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout on ${method} (${timeoutMs}ms)`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws && this.ws.readyState <= WebSocket.OPEN) {
      this.ws.close();
    }
  }
}

async function waitForDebugger(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return await res.json();
    } catch {
      // keep polling
    }
    await sleep(200);
  }
  throw new Error(`Chrome remote debugging did not open on port ${port}`);
}

async function withChrome(fn) {
  const exe = findBrowserExecutable();
  const port = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-cdp-"));

  const chromeArgs = [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu-sandbox",
    "--disable-dev-shm-usage",
    "--disable-blink-features=AutomationControlled",
    "--disable-background-networking",
    "--disable-sync",
    "--mute-audio",
    "--no-first-run",
    "--no-default-browser-check",
    "--ignore-certificate-errors",
    "--window-size=430,900",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    "about:blank",
  ];

  const proc = spawn(exe, chromeArgs, {
    stdio: ["ignore", "ignore", "ignore"],
    windowsHide: true,
  });

  try {
    await waitForDebugger(port, 15000);
    return await fn(port);
  } finally {
    try {
      proc.kill("SIGTERM");
    } catch {
      // ignore
    }
    await sleep(400);
    try {
      if (!proc.killed) proc.kill("SIGKILL");
    } catch {
      // ignore
    }
    for (let attempt = 0; attempt < 5; attempt += 1) {
      try {
        fs.rmSync(userDataDir, { recursive: true, force: true });
        break;
      } catch {
        await sleep(300);
      }
    }
  }
}

async function captureMobileUrl(port, url, outPath, opts = {}) {
  const {
    loadTimeoutMs = 25000,
    settleMs = 2800,
    scrollSettleMs = 0,
  } = opts;

  const targetRes = await fetch(
    `http://127.0.0.1:${port}/json/new?about:blank`,
    { method: "PUT" }
  );
  if (!targetRes.ok) {
    throw new Error(`Failed to create CDP tab: HTTP ${targetRes.status}`);
  }
  const target = await targetRes.json();
  const cdp = new CdpSession(target.webSocketDebuggerUrl);

  try {
    await cdp.connect();
    await cdp.send("Page.enable");
    await cdp.send("Network.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
      screenWidth: 390,
      screenHeight: 844,
    });
    await cdp.send("Emulation.setTouchEmulationEnabled", {
      enabled: true,
      maxTouchPoints: 5,
    });
    await cdp.send("Network.setUserAgentOverride", {
      userAgent: MOBILE_UA,
      acceptLanguage: "en-US,en;q=0.9",
      platform: "iPhone",
    });

    let loadResolved = false;
    const loadPromise = new Promise((resolve) => {
      const off = cdp.on("Page.loadEventFired", () => {
        loadResolved = true;
        off();
        resolve("load");
      });
      setTimeout(() => {
        if (!loadResolved) {
          off();
          resolve("timeout");
        }
      }, loadTimeoutMs);
    });

    await cdp.send("Page.navigate", { url }, 20000);
    const loadOutcome = await loadPromise;

    // Wait for fonts & web animations / hero videos / popups to paint
    try {
      await cdp.send(
        "Runtime.evaluate",
        {
          expression:
            "Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3500))])",
          awaitPromise: true,
          returnByValue: true,
        },
        6000
      );
    } catch {
      // ignore slow font promises
    }

    await sleep(settleMs);
    if (scrollSettleMs > 0) {
      await sleep(scrollSettleMs);
    }

    const metrics = await cdp.send("Runtime.evaluate", {
      expression:
        "({ title: document.title || '', scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth, bodyLen: (document.body?.innerText || '').trim().length })",
      returnByValue: true,
    });
    const info = metrics?.result?.value || {};

    const shot = await cdp.send(
      "Page.captureScreenshot",
      {
        format: "png",
        fromSurface: true,
        captureBeyondViewport: false,
      },
      25000
    );

    const rawBuf = Buffer.from(shot.data, "base64");
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    await sharp(rawBuf)
      .resize(780, 1688, { fit: "cover", position: "top" })
      .png({ compressionLevel: 8, adaptiveFiltering: true })
      .toFile(outPath);

    return {
      outPath,
      loadOutcome,
      overflowPx: Math.max(0, (info.scrollW || 0) - (info.innerW || 390)),
      title: info.title || "",
      bodyLen: info.bodyLen || 0,
      bytes: fs.statSync(outPath).size,
    };
  } finally {
    cdp.close();
    try {
      await fetch(`http://127.0.0.1:${port}/json/close/${target.id}`);
    } catch {
      // ignore
    }
  }
}

async function createRoundedScreenBuffer(imagePath, width, height, radius) {
  const maskSvg = Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${width}" height="${height}" rx="${radius}" ry="${radius}" fill="#ffffff"/>
    </svg>`
  );

  // Clean subtle inner hairline border (no floating notch covering real website headers!)
  const borderSvg = Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="${radius}" ry="${radius}" fill="none" stroke="#181715" stroke-opacity="0.14" stroke-width="1"/>
    </svg>`
  );

  return sharp(imagePath)
    .resize(width, height, { fit: "cover", position: "top" })
    .composite([
      { input: borderSvg, blend: "over" },
      { input: maskSvg, blend: "dest-in" },
    ])
    .png()
    .toBuffer();
}

async function buildBeforeAfterComposite({
  beforePath,
  afterPath,
  outPath,
  businessName,
  flawText,
  afterCaption = "1-Tap Call · Fast Load · Mobile-First",
}) {
  const W = 1600;
  const H = 1320;
  const SCREEN_W = 432;
  const SCREEN_H = 935; // exact 390:844 ratio
  const BEZEL = 11;
  const FRAME_W = SCREEN_W + BEZEL * 2; // 454
  const FRAME_H = SCREEN_H + BEZEL * 2; // 957
  const LEFT_X = 185;
  const RIGHT_X = 961;
  const FRAME_Y = 230;
  const LEFT_CX = LEFT_X + Math.round(FRAME_W / 2); // 412
  const RIGHT_CX = RIGHT_X + Math.round(FRAME_W / 2); // 1188

  const safeName = xmlEscape(
    businessName.length > 44 ? `${businessName.slice(0, 42)}…` : businessName
  );
  const flawLines = wrapText(
    flawText || "Hard to navigate & missing clear mobile call action",
    48,
    2
  );
  const flawSvgText = flawLines
    .map(
      (line, idx) =>
        `<tspan x="${LEFT_CX}" dy="${idx === 0 ? 0 : 21}">${xmlEscape(
          line
        )}</tspan>`
    )
    .join("");

  const safeAfterCaption = xmlEscape(afterCaption);

  const backgroundSvg = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="phoneShadow" x="-12%" y="-8%" width="124%" height="122%">
          <feDropShadow dx="0" dy="22" stdDeviation="20" flood-color="#181715" flood-opacity="0.16"/>
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#181715" flood-opacity="0.08"/>
        </filter>
        <filter id="arrowShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#181715" flood-opacity="0.12"/>
        </filter>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F8F6F1"/>
          <stop offset="100%" stop-color="#F2EEE6"/>
        </linearGradient>
      </defs>

      <!-- Warm editorial canvas -->
      <rect width="${W}" height="${H}" fill="url(#bgGrad)"/>
      <rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="24" fill="none" stroke="#DFD9CE" stroke-width="1.5"/>

      <!-- Subtle top accent line -->
      <rect x="64" y="42" width="44" height="3" rx="1.5" fill="#181715"/>

      <!-- Header -->
      <text x="64" y="72" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="2.2" fill="#6E665C">MOBILE AUDIT &amp; PREVIEW  ·  390×844</text>
      <text x="64" y="116" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="700" fill="#181715">${safeName}</text>

      <!-- Top-right badge -->
      <rect x="1282" y="64" width="254" height="44" rx="22" fill="#181715"/>
      <text x="1409" y="91" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="1.4" fill="#F8F6F1">FREE PREVIEW  ·  $0 TO LOOK</text>

      <!-- Header divider -->
      <line x1="64" y1="146" x2="${W - 64}" y2="146" stroke="#DFD9CE" stroke-width="1"/>

      <!-- Left BEFORE pill -->
      <rect x="${LEFT_CX - 146}" y="172" width="292" height="38" rx="19" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.2"/>
      <circle cx="${LEFT_CX - 118}" cy="191" r="5" fill="#C93B2B"/>
      <text x="${LEFT_CX + 8}" y="196" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="0.8" fill="#9E2A1E">BEFORE  ·  Current Mobile Site</text>

      <!-- Right AFTER pill -->
      <rect x="${RIGHT_CX - 146}" y="172" width="292" height="38" rx="19" fill="#E6F4EE" stroke="#A7D7C2" stroke-width="1.2"/>
      <circle cx="${RIGHT_CX - 118}" cy="191" r="5" fill="#177A52"/>
      <text x="${RIGHT_CX + 8}" y="196" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="0.8" fill="#115C3E">AFTER  ·  New Mobile Preview</text>

      <!-- Left phone bezel -->
      <rect x="${LEFT_X}" y="${FRAME_Y}" width="${FRAME_W}" height="${FRAME_H}" rx="44" fill="#181715" filter="url(#phoneShadow)"/>
      <rect x="${LEFT_X + 2}" y="${FRAME_Y + 2}" width="${FRAME_W - 4}" height="${FRAME_H - 4}" rx="42" fill="none" stroke="#45413C" stroke-width="1"/>
      <rect x="${LEFT_X + BEZEL}" y="${FRAME_Y + BEZEL}" width="${SCREEN_W}" height="${SCREEN_H}" rx="34" fill="#FFFFFF"/>

      <!-- Right phone bezel -->
      <rect x="${RIGHT_X}" y="${FRAME_Y}" width="${FRAME_W}" height="${FRAME_H}" rx="44" fill="#181715" filter="url(#phoneShadow)"/>
      <rect x="${RIGHT_X + 2}" y="${FRAME_Y + 2}" width="${FRAME_W - 4}" height="${FRAME_H - 4}" rx="42" fill="none" stroke="#45413C" stroke-width="1"/>
      <rect x="${RIGHT_X + BEZEL}" y="${FRAME_Y + BEZEL}" width="${SCREEN_W}" height="${SCREEN_H}" rx="34" fill="#FFFFFF"/>

      <!-- Center arrow connector -->
      <line x1="${LEFT_X + FRAME_W + 26}" y1="${FRAME_Y + 478}" x2="754" y2="${FRAME_Y + 478}" stroke="#CFC8BC" stroke-width="1.5" stroke-dasharray="4 5"/>
      <line x1="846" y1="${FRAME_Y + 478}" x2="${RIGHT_X - 26}" y2="${FRAME_Y + 478}" stroke="#CFC8BC" stroke-width="1.5" stroke-dasharray="4 5"/>
      <circle cx="800" cy="${FRAME_Y + 478}" r="38" fill="#181715" filter="url(#arrowShadow)"/>
      <path d="M786 ${FRAME_Y + 478} L812 ${FRAME_Y + 478} M803 ${FRAME_Y + 468} L814 ${FRAME_Y + 478} L803 ${FRAME_Y + 488}" fill="none" stroke="#F8F6F1" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="800" y="${FRAME_Y + 542}" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.6" fill="#6E665C">REDESIGN</text>

      <!-- Captions below phones -->
      <text x="${LEFT_CX}" y="1216" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15.5" font-weight="600" fill="#7D3028">${flawSvgText}</text>
      <text x="${RIGHT_CX}" y="1218" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="600" fill="#145A3E">${safeAfterCaption}</text>

      <!-- Footer bar -->
      <line x1="64" y1="1256" x2="${W - 64}" y2="1256" stroke="#DFD9CE" stroke-width="1"/>
      <text x="64" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#181715">Emeka Okoli</text>
      <text x="160" y="1282" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" fill="#6E665C">·  emeka-studio.vercel.app  ·  okoli.emeka11@gmail.com</text>
      <text x="${W - 64}" y="1282" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600" fill="#6E665C">Built for urgent mobile calls · Reply with edits anytime</text>
    </svg>`
  );

  const [beforeScreen, afterScreen] = await Promise.all([
    createRoundedScreenBuffer(beforePath, SCREEN_W, SCREEN_H, 34),
    createRoundedScreenBuffer(afterPath, SCREEN_W, SCREEN_H, 34),
  ]);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  await sharp(backgroundSvg)
    .composite([
      {
        input: beforeScreen,
        left: LEFT_X + BEZEL,
        top: FRAME_Y + BEZEL,
      },
      {
        input: afterScreen,
        left: RIGHT_X + BEZEL,
        top: FRAME_Y + BEZEL,
      },
    ])
    .png({ compressionLevel: 8 })
    .toFile(outPath);

  return outPath;
}

async function runBatchMonday() {
  const prospects = loadProspects();
  const bySlug = new Map(prospects.map((p) => [p.slug, p]));
  const targets = MONDAY_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean);

  if (targets.length === 0) {
    throw new Error("No Monday prospect slugs matched ops/prospects.csv.");
  }

  console.log(
    `\nCapturing ${targets.length} Monday BEFORE screenshots at 390x844 (2x Retina)...\n`
  );

  const results = [];
  await withChrome(async (port) => {
    for (const p of targets) {
      const outPath = path.join(BEFORE_DIR, `${p.slug}.png`);
      let lastErr = null;
      let captured = null;

      for (let attempt = 1; attempt <= 2; attempt += 1) {
        try {
          captured = await captureMobileUrl(port, p.current_url, outPath, {
            loadTimeoutMs: attempt === 1 ? 24000 : 30000,
            settleMs: attempt === 1 ? 2600 : 3800,
          });
          break;
        } catch (err) {
          lastErr = err;
          console.warn(
            `  [retry ${attempt}] ${p.slug} (${p.current_url}): ${err.message}`
          );
          await sleep(800);
        }
      }

      if (captured) {
        const kb = (captured.bytes / 1024).toFixed(0);
        console.log(
          `  OK   ${p.slug.padEnd(32)} ${kb.padStart(4)} KB  overflow:${captured.overflowPx}px  load:${captured.loadOutcome}`
        );
        results.push({ slug: p.slug, ok: true, ...captured });
      } else {
        console.error(`  FAIL ${p.slug}: ${lastErr?.message || "unknown"}`);
        results.push({
          slug: p.slug,
          ok: false,
          error: lastErr?.message || "unknown",
        });
      }
    }
  });

  const okCount = results.filter((r) => r.ok).length;
  console.log(`\nBatch Monday complete: ${okCount}/${results.length} saved.\n`);
  if (okCount === 0) process.exit(1);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args["batch-monday"]) {
    await runBatchMonday();
    return;
  }

  if (args["before-only"]) {
    const { slug, url } = args;
    if (!slug || !url) {
      throw new Error(
        "Usage: node scripts/capture-before-after.mjs --before-only --slug <slug> --url <url>"
      );
    }
    const outPath = args.out || path.join(BEFORE_DIR, `${slug}.png`);
    const info = await withChrome((port) =>
      captureMobileUrl(port, url, outPath)
    );
    console.log(
      `Saved BEFORE shot: ${info.outPath} (${(info.bytes / 1024).toFixed(0)} KB, load:${info.loadOutcome}, overflow:${info.overflowPx}px)`
    );
    return;
  }

  // Default: full Before vs After comparison PNG
  const slug = args.slug;
  const afterUrl = args["after-url"];
  if (!slug || !afterUrl) {
    console.log(
      [
        "Usage:",
        "  Batch Monday BEFORE shots:",
        "    npm run capture:before-after -- --batch-monday",
        "  Single BEFORE shot:",
        "    npm run capture:before-after -- --before-only --slug <slug> --url <url>",
        "  Side-by-side BEFORE vs AFTER graphic:",
        '    npm run capture:before-after -- --slug <slug> --before-url <old-url> --after-url <preview-url> --name "Business Name" --flaw "Short flaw"',
      ].join("\n")
    );
    process.exit(1);
  }

  const prospects = loadProspects();
  const prospect = prospects.find((p) => p.slug === slug);
  const beforeUrl = args["before-url"] || prospect?.current_url;
  const businessName = args.name || prospect?.business_name || slug;
  const flawText = args.flaw || prospect?.mobile_flaw || "";
  const afterCaption =
    args["after-caption"] || "1-Tap Call · Fast Load · Mobile-First";
  const beforePath = path.join(BEFORE_DIR, `${slug}.png`);
  const outPath =
    args.out || path.join(COMPARE_DIR, `${slug}-comparison.png`);

  const tmpAfterPath = path.join(
    os.tmpdir(),
    `agy-after-${slug}-${Date.now()}.png`
  );

  try {
    await withChrome(async (port) => {
      if (args["refresh-before"] || !fs.existsSync(beforePath)) {
        if (!beforeUrl) {
          throw new Error(
            `No cached BEFORE shot at ${beforePath} and no --before-url provided.`
          );
        }
        console.log(`Capturing BEFORE (${beforeUrl})...`);
        const b = await captureMobileUrl(port, beforeUrl, beforePath);
        console.log(
          `  BEFORE saved: ${(b.bytes / 1024).toFixed(0)} KB (load:${b.loadOutcome}, overflow:${b.overflowPx}px)`
        );
      } else {
        console.log(`Reusing cached BEFORE shot: ${beforePath}`);
      }

      console.log(`Capturing AFTER (${afterUrl})...`);
      const a = await captureMobileUrl(port, afterUrl, tmpAfterPath, {
        loadTimeoutMs: 25000,
        settleMs: 3200,
      });
      console.log(
        `  AFTER captured: ${(a.bytes / 1024).toFixed(0)} KB (load:${a.loadOutcome}, overflow:${a.overflowPx}px)`
      );
    });

    await buildBeforeAfterComposite({
      beforePath,
      afterPath: tmpAfterPath,
      outPath,
      businessName,
      flawText,
      afterCaption,
    });

    const kb = (fs.statSync(outPath).size / 1024).toFixed(0);
    console.log(`\nSaved side-by-side comparison: ${outPath} (${kb} KB)\n`);
  } finally {
    try {
      if (fs.existsSync(tmpAfterPath)) fs.unlinkSync(tmpAfterPath);
    } catch {
      // ignore
    }
  }
}

main().catch((err) => {
  console.error(`\n[capture-before-after] ERROR: ${err.message}\n`);
  process.exit(1);
});
