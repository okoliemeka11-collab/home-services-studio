import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_ROOT = path.join(ROOT, "ops", "marketing", "instagram-pack");
const DIRS = {
  post1: path.join(OUT_ROOT, "post-1-before-after"),
  post2: path.join(OUT_ROOT, "post-2-live-demos"),
  post3: path.join(OUT_ROOT, "post-3-how-it-works"),
  stories: path.join(OUT_ROOT, "stories"),
  covers: path.join(OUT_ROOT, "covers"),
};

const BEFORE_SRC = path.join(
  ROOT,
  "ops",
  "screenshots",
  "before",
  "anthonys-air-cary.png"
);

const DEMO_URLS = {
  plumbing: "https://emeka-studio.vercel.app/preview/demo-plumbing",
  roofing: "https://emeka-studio.vercel.app/preview/demo-roofing",
  hvac: "https://emeka-studio.vercel.app/preview/demo-hvac",
};

const MOBILE_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";

const FONT = "Segoe UI, Arial, sans-serif";

function xmlEscape(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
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
  ].filter(Boolean);
  for (const exe of candidates) {
    if (fs.existsSync(exe)) return exe;
  }
  throw new Error("No Chrome or Edge executable found.");
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      server.close(() => resolve(addr.port));
    });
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
      const t = setTimeout(() => {
        ws.close();
        reject(new Error("CDP connect timeout"));
      }, 10000);
      ws.addEventListener("open", () => {
        clearTimeout(t);
        resolve();
      });
      ws.addEventListener("error", (err) => {
        clearTimeout(t);
        reject(err?.error || new Error("CDP error"));
      });
      ws.addEventListener("message", (event) => {
        const msg = JSON.parse(String(event.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej, timer } = this.pending.get(msg.id);
          clearTimeout(timer);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(`${msg.error.code}: ${msg.error.message}`));
          else res(msg.result);
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const cb of [...this.listeners.get(msg.method)]) cb(msg.params || {});
        }
      });
    });
  }
  on(method, cb) {
    if (!this.listeners.has(method)) this.listeners.set(method, new Set());
    this.listeners.get(method).add(cb);
    return () => this.listeners.get(method)?.delete(cb);
  }
  send(method, params = {}, timeoutMs = 25000) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout on ${method}`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    if (this.ws && this.ws.readyState <= WebSocket.OPEN) this.ws.close();
  }
}

async function waitForDebugger(port) {
  const start = Date.now();
  while (Date.now() - start < 15000) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return;
    } catch {
      // poll
    }
    await sleep(200);
  }
  throw new Error("Chrome CDP port failed to open");
}

async function withChrome(fn) {
  const exe = findBrowserExecutable();
  const port = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-ig-"));
  const proc = spawn(
    exe,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu-sandbox",
      "--disable-dev-shm-usage",
      "--mute-audio",
      "--no-first-run",
      "--no-default-browser-check",
      "--window-size=430,900",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: "ignore", windowsHide: true }
  );
  try {
    await waitForDebugger(port);
    return await fn(port);
  } finally {
    try {
      proc.kill("SIGTERM");
    } catch {
      // ignore
    }
    await sleep(400);
    for (let i = 0; i < 4; i++) {
      try {
        fs.rmSync(userDataDir, { recursive: true, force: true });
        break;
      } catch {
        await sleep(300);
      }
    }
  }
}

async function captureDemo(port, url, outPath) {
  const targetRes = await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
    method: "PUT",
  });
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
    await cdp.send("Network.setUserAgentOverride", {
      userAgent: MOBILE_UA,
      acceptLanguage: "en-US,en;q=0.9",
      platform: "iPhone",
    });

    await new Promise((resolve) => {
      let done = false;
      const off = cdp.on("Page.loadEventFired", () => {
        if (!done) {
          done = true;
          off();
          resolve();
        }
      });
      cdp.send("Page.navigate", { url }).catch(() => resolve());
      setTimeout(() => {
        if (!done) {
          done = true;
          off();
          resolve();
        }
      }, 24000);
    });

    try {
      await cdp.send("Runtime.evaluate", {
        expression:
          "Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3500))])",
        awaitPromise: true,
      });
    } catch {
      // ignore
    }
    await sleep(3200);

    const shot = await cdp.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
    });
    await sharp(Buffer.from(shot.data, "base64"))
      .resize(780, 1688, { fit: "cover", position: "top" })
      .png()
      .toFile(outPath);
  } finally {
    cdp.close();
    try {
      await fetch(`http://127.0.0.1:${port}/json/close/${target.id}`);
    } catch {
      // ignore
    }
  }
}

/**
 * Strictly anonymizes the legacy Before screenshot so NO real prospect's
 * business name, logo, phone number, city, or bio text is exposed on Instagram.
 */
async function createAnonymizedBefore(srcPath, outPath) {
  // Original is 780x1688
  const W = 780;
  const H = 1688;

  // Blur the header bar (0..215) to erase logo + phone number completely
  const headerBlur = await sharp(srcPath)
    .extract({ left: 0, top: 0, width: W, height: 215 })
    .blur(30)
    .toBuffer();

  // Blur the lower blue copy band (1260..1688) where the company name appears
  const footerBlur = await sharp(srcPath)
    .extract({ left: 0, top: 1260, width: W, height: H - 1260 })
    .blur(26)
    .toBuffer();

  // Blur the "Cary" / "10 YEARS" center overlap slightly? Keep overlap visually obvious
  // while completely redacting identifying words ("Cary", "10 YEARS", "Serv", truck door text).
  const overlaySvg = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <!-- Top header privacy bar replacing logo & phone -->
      <rect x="0" y="0" width="${W}" height="212" fill="#FFFFFF" fill-opacity="0.72"/>
      <rect x="28" y="68" width="490" height="82" rx="16" fill="#181715" fill-opacity="0.90"/>
      <text x="273" y="119" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" letter-spacing="1.4" fill="#F8F6F1">Typical Legacy Trade Site</text>
      <rect x="548" y="76" width="194" height="66" rx="12" fill="#D5D0C6" fill-opacity="0.75"/>
      <text x="645" y="118" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="#5A554E">(555) •••-••••</text>

      <!-- Redact city word "Cary" with generic label while keeping messy badge overlap visible -->
      <rect x="492" y="510" width="248" height="106" rx="14" fill="#D9702A" fill-opacity="0.96"/>
      <text x="616" y="582" text-anchor="middle" font-family="${FONT}" font-size="60" font-weight="800" fill="#FFE8CC">Local</text>

      <!-- Redact left edge "Serv" logo peek on truck door -->
      <rect x="0" y="900" width="58" height="92" rx="4" fill="#9E9B96" fill-opacity="0.96"/>

      <!-- Frosted privacy bar covering real business name inside bottom blue copy -->
      <rect x="0" y="1260" width="${W}" height="428" fill="#1D6692" fill-opacity="0.92"/>
      <rect x="34" y="1308" width="286" height="36" rx="8" fill="#FFFFFF" fill-opacity="0.22"/>
      <rect x="34" y="1376" width="690" height="22" rx="6" fill="#FFFFFF" fill-opacity="0.20"/>
      <rect x="34" y="1414" width="640" height="22" rx="6" fill="#FFFFFF" fill-opacity="0.16"/>
      <rect x="34" y="1452" width="590" height="22" rx="6" fill="#FFFFFF" fill-opacity="0.16"/>
      <rect x="34" y="1518" width="380" height="44" rx="10" fill="#102C3F" fill-opacity="0.55"/>
      <text x="224" y="1548" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="700" fill="#FFFFFF" fill-opacity="0.88">Names &amp; logo anonymized</text>
    </svg>`
  );

  await sharp(srcPath)
    .composite([
      { input: headerBlur, left: 0, top: 0 },
      { input: footerBlur, left: 0, top: 1260 },
      { input: overlaySvg, left: 0, top: 0 },
    ])
    .png()
    .toFile(outPath);
}

async function roundedPhoneBuffer(screenPath, screenW, screenH, bezel = 10) {
  const frameW = screenW + bezel * 2;
  const frameH = screenH + bezel * 2;
  const outerR = Math.round(frameW * 0.095);
  const innerR = Math.max(12, outerR - bezel);

  const maskSvg = Buffer.from(
    `<svg width="${screenW}" height="${screenH}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${screenW}" height="${screenH}" rx="${innerR}" ry="${innerR}" fill="#fff"/>
    </svg>`
  );

  const borderSvg = Buffer.from(
    `<svg width="${screenW}" height="${screenH}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0.5" y="0.5" width="${screenW - 1}" height="${screenH - 1}" rx="${innerR}" ry="${innerR}" fill="none" stroke="#181715" stroke-opacity="0.14" stroke-width="1"/>
    </svg>`
  );

  const screenBuf = await sharp(screenPath)
    .resize(screenW, screenH, { fit: "cover", position: "top" })
    .composite([
      { input: borderSvg, blend: "over" },
      { input: maskSvg, blend: "dest-in" },
    ])
    .png()
    .toBuffer();

  const frameSvg = Buffer.from(
    `<svg width="${frameW + 48}" height="${frameH + 56}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="sh" x="-20%" y="-12%" width="140%" height="135%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#141311" flood-opacity="0.22"/>
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#141311" flood-opacity="0.10"/>
        </filter>
      </defs>
      <rect x="24" y="16" width="${frameW}" height="${frameH}" rx="${outerR}" ry="${outerR}" fill="#171614" filter="url(#sh)"/>
      <rect x="25.5" y="17.5" width="${frameW - 3}" height="${frameH - 3}" rx="${outerR - 1}" ry="${outerR - 1}" fill="none" stroke="#4D4842" stroke-width="1"/>
    </svg>`
  );

  return sharp(frameSvg)
    .composite([{ input: screenBuf, left: 24 + bezel, top: 16 + bezel }])
    .png()
    .toBuffer();
}

function alabasterBg(W, H) {
  return Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F8F6F1"/>
          <stop offset="100%" stop-color="#EFEAE0"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#bg)"/>
      <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="28" fill="none" stroke="#DFD9CE" stroke-width="1.5"/>
    </svg>`
  );
}

function obsidianBg(W, H) {
  return Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ob" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1C1A17"/>
          <stop offset="100%" stop-color="#100F0D"/>
        </linearGradient>
        <radialGradient id="glow" cx="85%" cy="12%" r="55%">
          <stop offset="0%" stop-color="#D96B27" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#100F0D" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#ob)"/>
      <rect width="${W}" height="${H}" fill="url(#glow)"/>
      <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="28" fill="none" stroke="#2E2B27" stroke-width="1.5"/>
    </svg>`
  );
}

async function generateAll() {
  Object.values(DIRS).forEach((d) => fs.mkdirSync(d, { recursive: true }));

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-ig-screens-"));
  const screens = {
    beforeAnon: path.join(tmpDir, "before-anon.png"),
    plumbing: path.join(tmpDir, "plumbing.png"),
    roofing: path.join(tmpDir, "roofing.png"),
    hvac: path.join(tmpDir, "hvac.png"),
  };

  try {
    console.log("1. Anonymizing BEFORE reference screenshot...");
    await createAnonymizedBefore(BEFORE_SRC, screens.beforeAnon);

    console.log("2. Capturing 3 live Vercel trade demos at 390x844 (2x Retina)...");
    await withChrome(async (port) => {
      for (const [key, url] of Object.entries(DEMO_URLS)) {
        console.log(`   - ${key}: ${url}`);
        await captureDemo(port, url, screens[key]);
      }
    });

    console.log("3. Rendering 17 agency-grade Instagram PNG assets...");

    // =========================================================
    // POST 1 — BEFORE & AFTER (1080x1350, safe 1080x1080 center!)
    // =========================================================
    {
      const W = 1080;
      const H = 1350;
      const pBefore = await roundedPhoneBuffer(screens.beforeAnon, 356, 770, 9);
      const pAfter = await roundedPhoneBuffer(screens.hvac, 356, 770, 9);

      const overlay = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <!-- Safe 1080x1080 center starts at y=135, ends at y=1215 -->
          <rect x="64" y="158" width="44" height="4" rx="2" fill="#181715"/>
          <text x="64" y="188" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#6E665C">BEFORE &amp; AFTER  ·  MOBILE REDESIGN</text>
          <text x="64" y="246" font-family="${FONT}" font-size="48" font-weight="800" fill="#181715">Why Trade Sites Lose</text>
          <text x="64" y="302" font-family="${FONT}" font-size="48" font-weight="800" fill="#C94B2A">Calls on Mobile.</text>

          <!-- Pills -->
          <rect x="128" y="338" width="276" height="40" rx="20" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.2"/>
          <circle cx="158" cy="358" r="5" fill="#C93B2B"/>
          <text x="275" y="364" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#9E2A1E">BEFORE  ·  Cluttered</text>

          <rect x="676" y="338" width="276" height="40" rx="20" fill="#E6F4EE" stroke="#A7D7C2" stroke-width="1.2"/>
          <circle cx="706" cy="358" r="5" fill="#177A52"/>
          <text x="822" y="364" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#115C3E">AFTER  ·  1-Tap Call</text>

          <!-- Arrow badge -->
          <circle cx="540" cy="790" r="34" fill="#181715"/>
          <path d="M527 790 L551 790 M543 780 L553 790 L543 800" fill="none" stroke="#F8F6F1" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

          <!-- Footer strip inside 1080x1350 -->
          <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#DFD9CE" stroke-width="1.2"/>
          <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#181715">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#6E665C">SWIPE FOR BREAKDOWN  →</text>
        </svg>`
      );

      await sharp(alabasterBg(W, H))
        .composite([
          { input: pBefore, left: 55, top: 382 },
          { input: pAfter, left: 603, top: 382 },
          { input: overlay, left: 0, top: 0 },
        ])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post1, "slide-1-cover.png"));

      const slide2 = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="112" width="44" height="4" rx="2" fill="#181715"/>
          <text x="64" y="146" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#6E665C">THE 3-SECOND MOBILE FIX</text>
          <text x="64" y="216" font-family="${FONT}" font-size="52" font-weight="800" fill="#181715">Homeowners pick the</text>
          <text x="64" y="276" font-family="${FONT}" font-size="52" font-weight="800" fill="#181715">first shop that works.</text>

          <!-- Card 1 -->
          <rect x="64" y="346" width="952" height="200" rx="24" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <rect x="104" y="388" width="66" height="66" rx="18" fill="#181715"/>
          <text x="137" y="431" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" fill="#F8F6F1">01</text>
          <text x="200" y="418" font-family="${FONT}" font-size="30" font-weight="800" fill="#181715">1-Tap Call Bar in the Thumb Zone</text>
          <text x="200" y="462" font-family="${FONT}" font-size="23" fill="#5A534B">No pinching, zooming, or plain-text numbers.</text>
          <text x="200" y="498" font-family="${FONT}" font-size="23" fill="#5A534B">Emergency callers dial in one tap from Google Maps.</text>

          <!-- Card 2 -->
          <rect x="64" y="576" width="952" height="200" rx="24" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <rect x="104" y="618" width="66" height="66" rx="18" fill="#177A52"/>
          <text x="137" y="661" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" fill="#FFFFFF">02</text>
          <text x="200" y="648" font-family="${FONT}" font-size="30" font-weight="800" fill="#181715">Google Reviews &amp; License Up Front</text>
          <text x="200" y="692" font-family="${FONT}" font-size="23" fill="#5A534B">Your 5-star reputation, years in business, and</text>
          <text x="200" y="728" font-family="${FONT}" font-size="23" fill="#5A534B">license number earn trust before they scroll.</text>

          <!-- Card 3 -->
          <rect x="64" y="806" width="952" height="200" rx="24" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <rect x="104" y="848" width="66" height="66" rx="18" fill="#C94B2A"/>
          <text x="137" y="891" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" fill="#FFFFFF">03</text>
          <text x="200" y="878" font-family="${FONT}" font-size="30" font-weight="800" fill="#181715">Instant Mobile Quote Form</text>
          <text x="200" y="922" font-family="${FONT}" font-size="23" fill="#5A534B">Fast-loading pages with zero popup spam and</text>
          <text x="200" y="958" font-family="${FONT}" font-size="23" fill="#5A534B">quote requests sent straight to your inbox.</text>

          <!-- CTA bar -->
          <rect x="64" y="1062" width="952" height="128" rx="24" fill="#181715"/>
          <text x="112" y="1116" font-family="${FONT}" font-size="29" font-weight="800" fill="#F8F6F1">Free live preview first — $0 upfront</text>
          <text x="112" y="1156" font-family="${FONT}" font-size="22" fill="#C9C2B8">$450 flat to launch in 48 hrs · $49/mo hosting &amp; edits</text>

          <text x="64" y="1282" font-family="${FONT}" font-size="19" font-weight="700" fill="#181715">DM &quot;PREVIEW&quot; OR TAP LINK IN BIO</text>
          <text x="1016" y="1282" text-anchor="end" font-family="${FONT}" font-size="18" fill="#6E665C">@okoli.emeka11</text>
        </svg>`
      );

      await sharp(alabasterBg(W, H))
        .composite([{ input: slide2, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post1, "slide-2-breakdown.png"));
    }

    // =========================================================
    // POST 2 — 3 LIVE TRADE DEMOS IN PHONE FRAMES (1080x1350)
    // =========================================================
    {
      const W = 1080;
      const H = 1350;
      const pSideLeft = await roundedPhoneBuffer(screens.plumbing, 266, 576, 8);
      const pSideRight = await roundedPhoneBuffer(screens.roofing, 266, 576, 8);
      const pCenter = await roundedPhoneBuffer(screens.hvac, 316, 684, 9);

      const coverOverlay = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="154" width="44" height="4" rx="2" fill="#D96B27"/>
          <text x="64" y="186" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#B8AFA3">LIVE PORTFOLIO  ·  PLUMBING · ROOFING · HVAC</text>
          <text x="64" y="250" font-family="${FONT}" font-size="48" font-weight="800" fill="#F8F6F1">3 Trade Websites Built</text>
          <text x="64" y="306" font-family="${FONT}" font-size="48" font-weight="800" fill="#F09A5E">to Make Phones Ring.</text>

          <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#2E2B27" stroke-width="1.2"/>
          <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#F8F6F1">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#F09A5E">SWIPE TO INSPECT ALL 3  →</text>
        </svg>`
      );

      await sharp(obsidianBg(W, H))
        .composite([
          { input: pSideLeft, left: 48, top: 446 },
          { input: pSideRight, left: 702, top: 446 },
          { input: pCenter, left: 349, top: 382 },
          { input: coverOverlay, left: 0, top: 0 },
        ])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post2, "slide-1-cover.png"));

      const singleDemoSpecs = [
        {
          file: "slide-2-plumbing.png",
          screen: screens.plumbing,
          pill: "PLUMBING  ·  AUSTIN, TX DEMO",
          pillBg: "#E3F2F3",
          pillFg: "#144F54",
          title: "Red River Plumbing",
          subtitle: "Emergency-ready layout built for fast calls.",
          bullets: [
            ["Sticky 1-tap Call & Book", "bar right in the thumb zone"],
            ["Upfront service & guarantee", "trust cards before you scroll"],
            ["Zero clutter, instant load", "on mobile cellular networks"],
          ],
          footerRight: "NEXT: ROOFING  →",
        },
        {
          file: "slide-3-roofing.png",
          screen: screens.roofing,
          pill: "ROOFING  ·  DENVER, CO DEMO",
          pillBg: "#F9ECE3",
          pillFg: "#A3451C",
          title: "Front Range Roofing",
          subtitle: "Built to convert storm-damaged homeowners.",
          bullets: [
            ["Interactive free roof", "inspection estimator flow"],
            ["Clean service-area map &", "project proof sections"],
            ["High-contrast typography", "built for bright sunlight"],
          ],
          footerRight: "NEXT: HVAC  →",
        },
        {
          file: "slide-4-hvac.png",
          screen: screens.hvac,
          pill: "HVAC  ·  PHOENIX, AZ DEMO",
          pillBg: "#ECEAE6",
          pillFg: "#181715",
          title: "Summit Air & Heating",
          subtitle: "24/7 dispatch vibe without agency bloat.",
          bullets: [
            ["Same-Day AC booking CTA", "visible right above the fold"],
            ["Thumb-zone Call Now &", "Book AC sticky bottom bar"],
            ["QA-tested across iPhone,", "tablet & desktop screens"],
          ],
          footerRight: "TRY ALL 3  ·  LINK IN BIO",
        },
      ];

      for (const spec of singleDemoSpecs) {
        const phone = await roundedPhoneBuffer(spec.screen, 412, 892, 10);
        const bg = alabasterBg(W, H);
        const cardsSvg = spec.bullets
          .map((pair, idx) => {
            const y = 392 + idx * 158;
            return `
            <rect x="64" y="${y}" width="438" height="136" rx="22" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
            <text x="96" y="${y + 42}" font-family="${FONT}" font-size="14" font-weight="800" letter-spacing="1.5" fill="#177A52">✓  BUILT IN</text>
            <text x="96" y="${y + 78}" font-family="${FONT}" font-size="22" font-weight="700" fill="#181715">${xmlEscape(pair[0])}</text>
            <text x="96" y="${y + 108}" font-family="${FONT}" font-size="21" font-weight="500" fill="#5A534B">${xmlEscape(pair[1])}</text>`;
          })
          .join("");

        const textOverlay = Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="64" y="130" width="320" height="40" rx="20" fill="${spec.pillBg}"/>
            <text x="224" y="156" text-anchor="middle" font-family="${FONT}" font-size="14" font-weight="800" letter-spacing="1.2" fill="${spec.pillFg}">${xmlEscape(spec.pill)}</text>
            <text x="64" y="236" font-family="${FONT}" font-size="48" font-weight="800" fill="#181715">${xmlEscape(spec.title)}</text>
            <text x="64" y="282" font-family="${FONT}" font-size="24" fill="#5A534B">${xmlEscape(spec.subtitle)}</text>

            ${cardsSvg}

            <!-- Offer chip -->
            <rect x="64" y="886" width="438" height="136" rx="22" fill="#181715"/>
            <text x="96" y="942" font-family="${FONT}" font-size="26" font-weight="800" fill="#F8F6F1">Free Preview First</text>
            <text x="96" y="982" font-family="${FONT}" font-size="20" fill="#C9C2B8">$450 flat · Live in 48 hours</text>

            <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#DFD9CE" stroke-width="1.2"/>
            <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#181715">emeka-studio.vercel.app</text>
            <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#181715">${xmlEscape(spec.footerRight)}</text>
          </svg>`
        );

        // Wrap slightly long bullets cleanly by shrinking font? Keep crisp! Check visually.
        await sharp(bg)
          .composite([
            { input: textOverlay, left: 0, top: 0 },
            { input: phone, left: 536, top: 274 },
          ])
          .png({ compressionLevel: 8 })
          .toFile(path.join(DIRS.post2, spec.file));
      }
    }

    // =========================================================
    // POST 3 — ZERO-RISK OFFER / HOW IT WORKS (1080x1350)
    // =========================================================
    {
      const W = 1080;
      const H = 1350;

      const s1 = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="76" y="250" width="52" height="4" rx="2" fill="#F09A5E"/>
          <text x="76" y="294" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2.8" fill="#B8AFA3">FOR PLUMBERS · ROOFERS · HVAC PROS</text>

          <text x="76" y="420" font-family="${FONT}" font-size="68" font-weight="800" fill="#F8F6F1">Stop paying</text>
          <text x="76" y="502" font-family="${FONT}" font-size="68" font-weight="800" fill="#F8F6F1">agencies</text>
          <text x="76" y="584" font-family="${FONT}" font-size="68" font-weight="800" fill="#F09A5E">$3,000+</text>
          <text x="76" y="666" font-family="${FONT}" font-size="68" font-weight="800" fill="#F8F6F1">before seeing</text>
          <text x="76" y="748" font-family="${FONT}" font-size="68" font-weight="800" fill="#F8F6F1">a single page.</text>

          <rect x="76" y="838" width="440" height="72" rx="36" fill="#F8F6F1"/>
          <text x="296" y="883" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" fill="#181715">See the zero-risk way  →</text>

          <line x1="76" y1="1244" x2="1004" y2="1244" stroke="#2E2B27" stroke-width="1.2"/>
          <text x="76" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#F8F6F1">EMEKA OKOLI STUDIO</text>
          <text x="1004" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" fill="#B8AFA3">@okoli.emeka11</text>
        </svg>`
      );

      await sharp(obsidianBg(W, H))
        .composite([{ input: s1, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post3, "slide-1-hook.png"));

      const s2 = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="118" width="44" height="4" rx="2" fill="#181715"/>
          <text x="64" y="152" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#6E665C">HOW IT WORKS  ·  ZERO CALLS NEEDED</text>
          <text x="64" y="226" font-family="${FONT}" font-size="54" font-weight="800" fill="#181715">Simple, fast &amp; $0 risk.</text>

          <!-- Step 1 -->
          <rect x="64" y="294" width="952" height="232" rx="26" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <text x="106" y="362" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2" fill="#177A52">STEP 01  ·  $0 UPFRONT</text>
          <text x="106" y="422" font-family="${FONT}" font-size="38" font-weight="800" fill="#181715">Get a Free Live Preview</text>
          <text x="106" y="472" font-family="${FONT}" font-size="24" fill="#5A534B">Open your custom mobile redesign right on your phone</text>
          <text x="106" y="502" font-family="${FONT}" font-size="24" fill="#5A534B">before paying a single dime. Don’t love it? Walk away.</text>

          <!-- Step 2 -->
          <rect x="64" y="556" width="952" height="232" rx="26" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <text x="106" y="624" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2" fill="#C94B2A">STEP 02  ·  100% ASYNC</text>
          <text x="106" y="684" font-family="${FONT}" font-size="38" font-weight="800" fill="#181715">Tweak Anything Over Email</text>
          <text x="106" y="734" font-family="${FONT}" font-size="24" fill="#5A534B">No forced sales calls or Zoom meetings between jobs.</text>
          <text x="106" y="764" font-family="${FONT}" font-size="24" fill="#5A534B">Reply with truck photos or wording and I update it fast.</text>

          <!-- Step 3 -->
          <rect x="64" y="818" width="952" height="232" rx="26" fill="#181715"/>
          <text x="106" y="886" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2" fill="#F09A5E">STEP 03  ·  48 HOURS</text>
          <text x="106" y="946" font-family="${FONT}" font-size="38" font-weight="800" fill="#F8F6F1">Launch on Your Domain</text>
          <text x="106" y="996" font-family="${FONT}" font-size="24" fill="#CFC8BE">You keep 100% ownership of your domain. We point</text>
          <text x="106" y="1026" font-family="${FONT}" font-size="24" fill="#CFC8BE">two DNS records and your new site goes live.</text>

          <text x="64" y="1282" font-family="${FONT}" font-size="19" font-weight="700" fill="#181715">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1282" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#6E665C">SWIPE FOR PRICING  →</text>
        </svg>`
      );

      await sharp(alabasterBg(W, H))
        .composite([{ input: s2, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post3, "slide-2-steps.png"));

      const s3 = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="118" width="44" height="4" rx="2" fill="#F09A5E"/>
          <text x="64" y="152" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#B8AFA3">TRANSPARENT PRICING  ·  NO HIDDEN FEES</text>
          <text x="64" y="230" font-family="${FONT}" font-size="56" font-weight="800" fill="#F8F6F1">One clear price.</text>

          <!-- Pricing card -->
          <rect x="64" y="294" width="952" height="624" rx="30" fill="#F8F6F1"/>
          <text x="116" y="388" font-family="${FONT}" font-size="20" font-weight="800" letter-spacing="1.6" fill="#6E665C">COMPLETE MOBILE REDESIGN</text>
          <text x="116" y="502" font-family="${FONT}" font-size="96" font-weight="800" fill="#181715">$450</text>
          <text x="372" y="492" font-family="${FONT}" font-size="30" font-weight="700" fill="#6E665C">flat setup</text>
          <text x="116" y="556" font-family="${FONT}" font-size="28" font-weight="700" fill="#177A52">+ $49 / month hosting &amp; unlimited edits</text>
          <line x1="116" y1="598" x2="964" y2="598" stroke="#DFD9CE" stroke-width="1.5"/>

          <text x="116" y="660" font-family="${FONT}" font-size="26" font-weight="600" fill="#181715">✓   Custom mobile-first design (no cheap template)</text>
          <text x="116" y="718" font-family="${FONT}" font-size="26" font-weight="600" fill="#181715">✓   1-tap click-to-call bar &amp; live quote form</text>
          <text x="116" y="776" font-family="${FONT}" font-size="26" font-weight="600" fill="#181715">✓   100% ownership of your domain — cancel anytime</text>
          <text x="116" y="834" font-family="${FONT}" font-size="26" font-weight="600" fill="#181715">✓   Free preview first — only pay if you love it</text>

          <!-- CTA pill -->
          <rect x="64" y="968" width="952" height="148" rx="26" fill="#D96B27"/>
          <text x="540" y="1032" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="#FFFFFF">DM &quot;PREVIEW&quot; to get yours free</text>
          <text x="540" y="1078" text-anchor="middle" font-family="${FONT}" font-size="23" font-weight="600" fill="#FFF3E9">Or tap the link in my bio: emeka-studio.vercel.app</text>

          <text x="64" y="1282" font-family="${FONT}" font-size="19" font-weight="700" fill="#F8F6F1">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1282" text-anchor="end" font-family="${FONT}" font-size="18" fill="#B8AFA3">@okoli.emeka11</text>
        </svg>`
      );

      await sharp(obsidianBg(W, H))
        .composite([{ input: s3, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post3, "slide-3-pricing.png"));
    }

    // =========================================================
    // 5 STORY HIGHLIGHT SLIDES (1080x1920, bottom 280px clear for Link Sticker!)
    // =========================================================
    {
      const W = 1080;
      const H = 1920;

      const storyDemos = [
        {
          file: "story-1-demo-plumbing.png",
          screen: screens.plumbing,
          eyebrow: "LIVE DEMO 01 / 03  ·  PLUMBING",
          headline: "Built for urgent",
          accent: "plumbing calls.",
          sub: "1-tap call bar · Clear guarantees · Fast load",
          bg: "obsidian",
        },
        {
          file: "story-2-demo-roofing.png",
          screen: screens.roofing,
          eyebrow: "LIVE DEMO 02 / 03  ·  ROOFING",
          headline: "Built for storm",
          accent: "inspection leads.",
          sub: "Interactive quote flow · Clean proof · Mobile-first",
          bg: "alabaster",
        },
        {
          file: "story-3-demo-hvac.png",
          screen: screens.hvac,
          eyebrow: "LIVE DEMO 03 / 03  ·  HVAC",
          headline: "Built for 24/7",
          accent: "AC dispatch.",
          sub: "Thumb-zone buttons · Same-day booking · Zero clutter",
          bg: "obsidian",
        },
      ];

      for (const sd of storyDemos) {
        const dark = sd.bg === "obsidian";
        const phone = await roundedPhoneBuffer(sd.screen, 488, 1056, 11);
        const ov = Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="218" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="${dark ? "#F09A5E" : "#C94B2A"}">${xmlEscape(sd.eyebrow)}</text>
            <text x="540" y="294" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${dark ? "#F8F6F1" : "#181715"}">${xmlEscape(sd.headline)}</text>
            <text x="540" y="358" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${dark ? "#F09A5E" : "#144F54"}">${xmlEscape(sd.accent)}</text>
            <text x="540" y="410" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="600" fill="${dark ? "#C9C2B8" : "#5A534B"}">${xmlEscape(sd.sub)}</text>

            <!-- Subtle safe-zone cue for IG Link Sticker (bottom y=1600..1800 left clean) -->
            <text x="540" y="1592" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2" fill="${dark ? "#9D958A" : "#7A736A"}">TAP BELOW TO TEST IT LIVE  ↓</text>
          </svg>`
        );

        await sharp(dark ? obsidianBg(W, H) : alabasterBg(W, H))
          .composite([
            { input: ov, left: 0, top: 0 },
            { input: phone, left: 261, top: 446 },
          ])
          .png({ compressionLevel: 8 })
          .toFile(path.join(DIRS.stories, sd.file));
      }

      // Story 4 — Before/After (anonymized!)
      {
        const pBefore = await roundedPhoneBuffer(screens.beforeAnon, 396, 856, 9);
        const pAfter = await roundedPhoneBuffer(screens.hvac, 396, 856, 9);
        const ov = Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="220" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#C94B2A">BEFORE &amp; AFTER  ·  390×844</text>
            <text x="540" y="298" text-anchor="middle" font-family="${FONT}" font-size="54" font-weight="800" fill="#181715">Same trade.</text>
            <text x="540" y="362" text-anchor="middle" font-family="${FONT}" font-size="54" font-weight="800" fill="#177A52">Way more calls.</text>

            <rect x="136" y="424" width="260" height="44" rx="22" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.2"/>
            <text x="266" y="453" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" fill="#9E2A1E">BEFORE</text>

            <rect x="684" y="424" width="260" height="44" rx="22" fill="#E6F4EE" stroke="#A7D7C2" stroke-width="1.2"/>
            <text x="814" y="453" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" fill="#115C3E">AFTER</text>

            <circle cx="540" cy="924" r="36" fill="#181715"/>
            <path d="M527 924 L551 924 M543 914 L553 924 L543 934" fill="none" stroke="#F8F6F1" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

            <text x="540" y="1462" text-anchor="middle" font-family="${FONT}" font-size="25" font-weight="700" fill="#181715">Free preview of YOUR site first — $0 risk</text>
            <text x="540" y="1592" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2" fill="#7A736A">TAP BELOW OR DM &quot;PREVIEW&quot;  ↓</text>
          </svg>`
        );
        await sharp(alabasterBg(W, H))
          .composite([
            { input: pBefore, left: 35, top: 486 },
            { input: pAfter, left: 583, top: 486 },
            { input: ov, left: 0, top: 0 },
          ])
          .png({ compressionLevel: 8 })
          .toFile(path.join(DIRS.stories, "story-4-before-after.png"));
      }

      // Story 5 — Pricing / FAQ
      {
        const ov = Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="230" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#F09A5E">PRICING &amp; FAQ</text>
            <text x="540" y="310" text-anchor="middle" font-family="${FONT}" font-size="58" font-weight="800" fill="#F8F6F1">No surprises.</text>

            <rect x="76" y="378" width="928" height="250" rx="28" fill="#F8F6F1"/>
            <text x="128" y="458" font-family="${FONT}" font-size="22" font-weight="800" fill="#6E665C">FLAT SETUP</text>
            <text x="128" y="556" font-family="${FONT}" font-size="88" font-weight="800" fill="#181715">$450</text>
            <text x="372" y="544" font-family="${FONT}" font-size="30" font-weight="700" fill="#177A52">+ $49/mo hosting &amp; edits</text>
            <text x="128" y="598" font-family="${FONT}" font-size="22" fill="#5A534B">Cancel anytime · No contracts · Live in 48 hours</text>

            <rect x="76" y="666" width="928" height="224" rx="24" fill="#211F1C" stroke="#34302B" stroke-width="1.5"/>
            <text x="122" y="732" font-family="${FONT}" font-size="26" font-weight="800" fill="#F09A5E">Do I pay anything upfront?</text>
            <text x="122" y="786" font-family="${FONT}" font-size="24" fill="#E8E2D8">Nope — $0 to see your custom mobile preview first.</text>
            <text x="122" y="824" font-family="${FONT}" font-size="24" fill="#E8E2D8">Only pay if you love it and want it launched.</text>

            <rect x="76" y="920" width="928" height="224" rx="24" fill="#211F1C" stroke="#34302B" stroke-width="1.5"/>
            <text x="122" y="986" font-family="${FONT}" font-size="26" font-weight="800" fill="#F09A5E">Do I keep owning my domain?</text>
            <text x="122" y="1040" font-family="${FONT}" font-size="24" fill="#E8E2D8">100% yes. It stays in your GoDaddy / Namecheap</text>
            <text x="122" y="1078" font-family="${FONT}" font-size="24" fill="#E8E2D8">account — we just point two DNS records to it.</text>

            <rect x="76" y="1174" width="928" height="224" rx="24" fill="#211F1C" stroke="#34302B" stroke-width="1.5"/>
            <text x="122" y="1240" font-family="${FONT}" font-size="26" font-weight="800" fill="#F09A5E">Do we need a sales call?</text>
            <text x="122" y="1294" font-family="${FONT}" font-size="24" fill="#E8E2D8">Never. Everything runs over email around your job</text>
            <text x="122" y="1332" font-family="${FONT}" font-size="24" fill="#E8E2D8">schedule — keeps prices at $450 instead of $3k+.</text>

            <text x="540" y="1592" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2" fill="#9D958A">TAP BELOW FOR YOUR FREE PREVIEW  ↓</text>
          </svg>`
        );
        await sharp(obsidianBg(W, H))
          .composite([{ input: ov, left: 0, top: 0 }])
          .png({ compressionLevel: 8 })
          .toFile(path.join(DIRS.stories, "story-5-pricing-faq.png"));
      }
    }

    // =========================================================
    // 3 STORY HIGHLIGHT COVERS (1080x1080 centered obsidian circle)
    // =========================================================
    {
      const covers = [
        {
          file: "cover-live-demos.png",
          label: "LIVE DEMOS",
          // Clean phone frame vector icon
          icon: `<rect x="468" y="346" width="144" height="248" rx="28" fill="none" stroke="#F8F6F1" stroke-width="16"/>
                 <line x1="518" y1="546" x2="562" y2="546" stroke="#F09A5E" stroke-width="14" stroke-linecap="round"/>
                 <circle cx="540" cy="400" r="14" fill="#F09A5E"/>`,
        },
        {
          file: "cover-before-after.png",
          label: "BEFORE / AFTER",
          // Clean split comparison + arrow vector icon
          icon: `<rect x="410" y="366" width="108" height="208" rx="18" fill="none" stroke="#B8AFA3" stroke-width="14"/>
                 <rect x="562" y="366" width="108" height="208" rx="18" fill="none" stroke="#6CE0A9" stroke-width="14"/>
                 <path d="M498 470 L582 470 M558 446 L584 470 L558 494" fill="none" stroke="#F8F6F1" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`,
        },
        {
          file: "cover-pricing-faq.png",
          label: "PRICING",
          // Crisp price / dollar emblem
          icon: `<circle cx="540" cy="470" r="118" fill="none" stroke="#F09A5E" stroke-width="14"/>
                 <text x="540" y="516" text-anchor="middle" font-family="${FONT}" font-size="132" font-weight="800" fill="#F8F6F1">$</text>`,
        },
      ];

      for (const c of covers) {
        const svg = Buffer.from(
          `<svg width="1080" height="1080" xmlns="http://www.w3.org/2000/svg">
            <rect width="1080" height="1080" fill="#181715"/>
            <circle cx="540" cy="480" r="300" fill="#23211E" stroke="#3B3732" stroke-width="4"/>
            ${c.icon}
            <text x="540" y="694" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="800" letter-spacing="4.2" fill="#F8F6F1">${xmlEscape(c.label)}</text>
          </svg>`
        );
        await sharp(svg)
          .png({ compressionLevel: 8 })
          .toFile(path.join(DIRS.covers, c.file));
      }
    }

    console.log(`\nInstagram Visual Pack complete! Saved under: ${OUT_ROOT}\n`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

generateAll().catch((err) => {
  console.error(`\n[generate-ig-pack] ERROR: ${err.message}\n`);
  process.exit(1);
});
