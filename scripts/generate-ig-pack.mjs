import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "ops", "marketing", "brand");
const OUT_ROOT = path.join(ROOT, "ops", "marketing", "instagram-pack");
const DIRS = {
  brand: BRAND_DIR,
  post1: path.join(OUT_ROOT, "post-1-before-after"),
  post2: path.join(OUT_ROOT, "post-2-live-demos"),
  post3: path.join(OUT_ROOT, "post-3-how-it-works"),
  stories: path.join(OUT_ROOT, "stories"),
  covers: path.join(OUT_ROOT, "covers"),
};

const HANDLE = "@emekaokolistudio";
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
const SERIF = "Georgia, 'Times New Roman', serif";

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

async function hidePreviewBanner(cdp) {
  try {
    await cdp.send("Runtime.evaluate", {
      expression: `
        Array.from(document.querySelectorAll('div')).forEach(el => {
          const cls = el.className ? String(el.className) : '';
          const txt = el.textContent || '';
          if (cls.includes('bg-[#2B2520]') && (txt.includes('Demo Makeover') || txt.includes('Live Preview'))) {
            el.style.display = 'none';
          }
        });
        window.scrollTo(0, 0);
      `,
    });
  } catch {
    // ignore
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
    await sleep(3000);
    await hidePreviewBanner(cdp);
    await sleep(500);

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

async function generateStudioAvatar(outPath) {
  // Circle-safe 1080x1080 architectural studio monogram matching Stripe & website.
  // No square outer border; generous >=22% safe circular padding so IG/FB avatars never clip.
  const svg = Buffer.from(
    `<svg width="1080" height="1080" viewBox="0 0 1080 1080" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="avGlow" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stop-color="#352E28"/>
          <stop offset="100%" stop-color="#221D19"/>
        </radialGradient>
      </defs>
      <rect width="1080" height="1080" fill="url(#avGlow)"/>
      <!-- Subtle circular architectural accent strictly inside IG/FB circle crop -->
      <circle cx="540" cy="540" r="468" fill="none" stroke="#E09158" stroke-opacity="0.22" stroke-width="3"/>
      <text x="540" y="596" text-anchor="middle" fill="#FAF9F6"
            font-family="${SERIF}" font-size="370" font-weight="400" letter-spacing="-10">EO</text>
      <rect x="372" y="668" width="336" height="14" rx="2" fill="#E09158"/>
      <text x="540" y="758" text-anchor="middle" fill="#DFD7CE"
            font-family="${FONT}" font-size="48" font-weight="600" letter-spacing="18">STUDIO</text>
    </svg>`
  );
  await sharp(svg).png({ compressionLevel: 8 }).toFile(outPath);
}

async function createAnonymizedBefore(srcPath, outPath) {
  const W = 780;
  const H = 1688;
  const headerBlur = await sharp(srcPath)
    .extract({ left: 0, top: 0, width: W, height: 215 })
    .blur(30)
    .toBuffer();
  const footerBlur = await sharp(srcPath)
    .extract({ left: 0, top: 1260, width: W, height: H - 1260 })
    .blur(26)
    .toBuffer();
  const truckSliverBlur = await sharp(srcPath)
    .extract({ left: 0, top: 880, width: 70, height: 140 })
    .blur(20)
    .toBuffer();

  const overlaySvg = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="${W}" height="212" fill="#FFFFFF" fill-opacity="0.78"/>
      <rect x="28" y="68" width="490" height="82" rx="16" fill="#181715" fill-opacity="0.92"/>
      <text x="273" y="119" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" letter-spacing="1.2" fill="#F8F6F1">Typical Legacy Trade Site</text>
      <rect x="548" y="76" width="194" height="66" rx="12" fill="#D5D0C6" fill-opacity="0.82"/>
      <text x="645" y="118" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="#5A554E">(555) ***-****</text>

      <rect x="492" y="510" width="250" height="108" rx="14" fill="#D9702A" fill-opacity="0.98"/>
      <text x="617" y="583" text-anchor="middle" font-family="${FONT}" font-size="60" font-weight="800" fill="#FFE8CC">Local</text>

      <rect x="0" y="880" width="68" height="140" fill="#A6A6A6" fill-opacity="0.96"/>

      <rect x="0" y="1260" width="${W}" height="428" fill="#1D6692" fill-opacity="0.94"/>
      <rect x="34" y="1308" width="286" height="36" rx="8" fill="#FFFFFF" fill-opacity="0.22"/>
      <rect x="34" y="1376" width="690" height="22" rx="6" fill="#FFFFFF" fill-opacity="0.20"/>
      <rect x="34" y="1414" width="640" height="22" rx="6" fill="#FFFFFF" fill-opacity="0.16"/>
      <rect x="34" y="1452" width="590" height="22" rx="6" fill="#FFFFFF" fill-opacity="0.16"/>
      <rect x="34" y="1518" width="380" height="44" rx="10" fill="#102C3F" fill-opacity="0.60"/>
      <text x="224" y="1548" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="700" fill="#FFFFFF" fill-opacity="0.92">Names &amp; logo anonymized</text>
    </svg>`
  );

  await sharp(srcPath)
    .composite([
      { input: headerBlur, left: 0, top: 0 },
      { input: footerBlur, left: 0, top: 1260 },
      { input: truckSliverBlur, left: 0, top: 880 },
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
          <stop offset="0%" stop-color="#FAF9F6"/>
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
          <stop offset="0%" stop-color="#2B2520"/>
          <stop offset="100%" stop-color="#14110F"/>
        </linearGradient>
        <radialGradient id="glow" cx="85%" cy="12%" r="55%">
          <stop offset="0%" stop-color="#E09158" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#14110F" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#ob)"/>
      <rect width="${W}" height="${H}" fill="url(#glow)"/>
      <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="28" fill="none" stroke="#3B332C" stroke-width="1.5"/>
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
    console.log("1. Generating circle-safe architectural EO STUDIO avatar (1080x1080)...");
    await generateStudioAvatar(path.join(DIRS.brand, "eo-avatar-1080.png"));

    console.log("2. Anonymizing BEFORE reference screenshot...");
    await createAnonymizedBefore(BEFORE_SRC, screens.beforeAnon);

    console.log("3. Capturing 3 live Vercel trade demos (banner hidden, 390x844 @2x)...");
    await withChrome(async (port) => {
      for (const [key, url] of Object.entries(DEMO_URLS)) {
        console.log(`   - ${key}: ${url}`);
        await captureDemo(port, url, screens[key]);
      }
    });

    console.log("4. Rendering 3 flagship IG carousels, 5 Stories & 4 Highlight covers...");

    // =========================================================
    // POST 1: BEFORE & AFTER (3 slides, 1080x1350, Anti-AI)
    // =========================================================
    {
      const W = 1080;
      const H = 1350;
      const pBefore = await roundedPhoneBuffer(screens.beforeAnon, 356, 770, 9);
      const pAfter = await roundedPhoneBuffer(screens.hvac, 356, 770, 9);

      const overlay = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="154" width="44" height="4" rx="2" fill="#2B2520"/>
          <text x="64" y="186" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#6E665C">BEFORE &amp; AFTER  ·  MOBILE AUDIT</text>
          <text x="64" y="248" font-family="${FONT}" font-size="48" font-weight="800" fill="#181715">Why Local Trade Sites</text>
          <text x="64" y="304" font-family="${FONT}" font-size="48" font-weight="800" fill="#B86B35">Lose Calls on Mobile.</text>

          <rect x="128" y="338" width="276" height="40" rx="20" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.2"/>
          <circle cx="158" cy="358" r="5" fill="#C93B2B"/>
          <text x="275" y="364" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#9E2A1E">BEFORE  ·  Cluttered</text>

          <rect x="676" y="338" width="276" height="40" rx="20" fill="#E6F4EE" stroke="#A7D7C2" stroke-width="1.2"/>
          <circle cx="706" cy="358" r="5" fill="#177A52"/>
          <text x="822" y="364" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#115C3E">AFTER  ·  1-Tap Call</text>

          <circle cx="540" cy="790" r="34" fill="#2B2520"/>
          <path d="M527 790 L551 790 M543 780 L553 790 L543 800" fill="none" stroke="#FAF9F6" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

          <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#DFD9CE" stroke-width="1.2"/>
          <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#2B2520">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#6E665C">${HANDLE}</text>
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
          <rect x="64" y="112" width="44" height="4" rx="2" fill="#2B2520"/>
          <text x="64" y="146" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#6E665C">WHAT ACTUALLY FIXES IT</text>
          <text x="64" y="216" font-family="${FONT}" font-size="52" font-weight="800" fill="#181715">Homeowners call the</text>
          <text x="64" y="276" font-family="${FONT}" font-size="52" font-weight="800" fill="#181715">first page that works.</text>

          <rect x="64" y="346" width="952" height="200" rx="24" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <rect x="104" y="388" width="66" height="66" rx="18" fill="#2B2520"/>
          <text x="137" y="431" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" fill="#FAF9F6">01</text>
          <text x="200" y="418" font-family="${FONT}" font-size="30" font-weight="800" fill="#181715">1-Tap Call Bar Where the Thumb Lands</text>
          <text x="200" y="462" font-family="${FONT}" font-size="23" fill="#5A534B">No pinching, zooming, or plain-text numbers.</text>
          <text x="200" y="498" font-family="${FONT}" font-size="23" fill="#5A534B">Callers dial straight from Google Maps in one tap.</text>

          <rect x="64" y="576" width="952" height="200" rx="24" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <rect x="104" y="618" width="66" height="66" rx="18" fill="#177A52"/>
          <text x="137" y="661" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" fill="#FFFFFF">02</text>
          <text x="200" y="648" font-family="${FONT}" font-size="30" font-weight="800" fill="#181715">Reviews &amp; License Above the Fold</text>
          <text x="200" y="692" font-family="${FONT}" font-size="23" fill="#5A534B">Your years on the job, local reviews, and license</text>
          <text x="200" y="728" font-family="${FONT}" font-size="23" fill="#5A534B">number show up before they even scroll.</text>

          <rect x="64" y="806" width="952" height="200" rx="24" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <rect x="104" y="848" width="66" height="66" rx="18" fill="#B86B35"/>
          <text x="137" y="891" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" fill="#FFFFFF">03</text>
          <text x="200" y="878" font-family="${FONT}" font-size="30" font-weight="800" fill="#181715">Simple Mobile Quote Form</text>
          <text x="200" y="922" font-family="${FONT}" font-size="23" fill="#5A534B">No coupon popups blocking the screen. Quote</text>
          <text x="200" y="958" font-family="${FONT}" font-size="23" fill="#5A534B">requests land straight in your regular email.</text>

          <rect x="64" y="1062" width="952" height="128" rx="24" fill="#2B2520"/>
          <text x="112" y="1116" font-family="${FONT}" font-size="29" font-weight="800" fill="#FAF9F6">See a live mockup before you pay</text>
          <text x="112" y="1156" font-family="${FONT}" font-size="22" fill="#DFD7CE">$450 flat setup + $49/mo hosting &amp; email edits</text>

          <text x="64" y="1282" font-family="${FONT}" font-size="19" font-weight="700" fill="#2B2520">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1282" text-anchor="end" font-family="${FONT}" font-size="18" fill="#6E665C">${HANDLE}</text>
        </svg>`
      );

      await sharp(alabasterBg(W, H))
        .composite([{ input: slide2, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post1, "slide-2-breakdown.png"));

      const slide3 = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="76" y="218" width="52" height="4" rx="2" fill="#E09158"/>
          <text x="76" y="260" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2.8" fill="#C8BEB3">SOLO BUILDER  ·  OVER EMAIL</text>

          <text x="76" y="382" font-family="${FONT}" font-size="60" font-weight="800" fill="#FAF9F6">Want to see how</text>
          <text x="76" y="458" font-family="${FONT}" font-size="60" font-weight="800" fill="#E09158">yours would look</text>
          <text x="76" y="534" font-family="${FONT}" font-size="60" font-weight="800" fill="#FAF9F6">on a phone?</text>

          <text x="76" y="622" font-family="${FONT}" font-size="27" fill="#DFD7CE">I work solo with no office rent or sales reps.</text>
          <text x="76" y="664" font-family="${FONT}" font-size="27" fill="#DFD7CE">Send your link and I will build a working mockup</text>
          <text x="76" y="706" font-family="${FONT}" font-size="27" fill="#DFD7CE">first. Only pay if you want to put it live.</text>

          <rect x="76" y="792" width="928" height="196" rx="28" fill="#E09158"/>
          <text x="540" y="870" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="700" fill="#2B2520">COMMENT</text>
          <text x="540" y="948" text-anchor="middle" font-family="${FONT}" font-size="68" font-weight="800" letter-spacing="4" fill="#181715">&quot;PREVIEW&quot;</text>

          <text x="540" y="1062" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="600" fill="#FAF9F6">Or visit emeka-studio.vercel.app</text>
          <text x="540" y="1110" text-anchor="middle" font-family="${FONT}" font-size="22" fill="#C8BEB3">$450 flat setup + $49/mo hosting &amp; edits · Cancel anytime</text>

          <line x1="76" y1="1244" x2="1004" y2="1244" stroke="#3B332C" stroke-width="1.2"/>
          <text x="76" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#FAF9F6">EMEKA OKOLI STUDIO</text>
          <text x="1004" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" fill="#C8BEB3">${HANDLE}</text>
        </svg>`
      );

      await sharp(obsidianBg(W, H))
        .composite([{ input: slide3, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post1, "slide-3-cta.png"));
    }

    // =========================================================
    // POST 2: 3 LIVE TRADE DEMOS (4 slides, 1080x1350, No-Banner)
    // =========================================================
    {
      const W = 1080;
      const H = 1350;
      const pSideLeft = await roundedPhoneBuffer(screens.plumbing, 266, 576, 8);
      const pSideRight = await roundedPhoneBuffer(screens.roofing, 266, 576, 8);
      const pCenter = await roundedPhoneBuffer(screens.hvac, 316, 684, 9);

      const coverOverlay = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="154" width="44" height="4" rx="2" fill="#E09158"/>
          <text x="64" y="186" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#C8BEB3">LIVE DEMOS  ·  PLUMBING · ROOFING · HVAC</text>
          <text x="64" y="250" font-family="${FONT}" font-size="48" font-weight="800" fill="#FAF9F6">3 Trade Websites Built</text>
          <text x="64" y="306" font-family="${FONT}" font-size="48" font-weight="800" fill="#E09158">for Real Phone Calls.</text>

          <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#3B332C" stroke-width="1.2"/>
          <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#FAF9F6">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#E09158">${HANDLE}</text>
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
          subtitle: "Built for urgent leak and drain calls.",
          bullets: [
            ["Sticky 1-tap Call & Book", "bar right in the thumb zone"],
            ["Reviews and guarantees", "visible before scrolling"],
            ["Clean fast load speed", "on cellular connections"],
          ],
          footerRight: "NEXT: ROOFING  >",
        },
        {
          file: "slide-3-roofing.png",
          screen: screens.roofing,
          pill: "ROOFING  ·  DENVER, CO DEMO",
          pillBg: "#F9ECE3",
          pillFg: "#A3451C",
          title: "Front Range Roofing",
          subtitle: "Clear layout for storm inspection leads.",
          bullets: [
            ["Simple roof inspection", "request right above the fold"],
            ["Service area and past", "project photos up front"],
            ["High-contrast text", "readable outdoors in daylight"],
          ],
          footerRight: "NEXT: HVAC  >",
        },
        {
          file: "slide-4-hvac.png",
          screen: screens.hvac,
          pill: "HVAC  ·  PHOENIX, AZ DEMO",
          pillBg: "#ECEAE6",
          pillFg: "#2B2520",
          title: "Summit Air & Heating",
          subtitle: "Made for 24/7 AC repair calls.",
          bullets: [
            ["Same-day booking button", "visible on first load"],
            ["Thumb-zone Call Now", "sticky bottom bar"],
            ["Tested cleanly across", "iPhone, tablet & desktop"],
          ],
          footerRight: "ALL 3 LIVE IN BIO",
        },
      ];

      for (const spec of singleDemoSpecs) {
        const phone = await roundedPhoneBuffer(spec.screen, 412, 892, 10);
        const cardsSvg = spec.bullets
          .map((pair, idx) => {
            const y = 392 + idx * 158;
            return `
            <rect x="64" y="${y}" width="438" height="136" rx="22" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
            <text x="96" y="${y + 42}" font-family="${FONT}" font-size="14" font-weight="800" letter-spacing="1.5" fill="#177A52">INCLUDED</text>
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

            <rect x="64" y="886" width="438" height="136" rx="22" fill="#2B2520"/>
            <text x="96" y="942" font-family="${FONT}" font-size="25" font-weight="800" fill="#FAF9F6">Live Mockup First</text>
            <text x="96" y="982" font-family="${FONT}" font-size="19" fill="#DFD7CE">$450 flat + $49/mo · 48 hrs</text>

            <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#DFD9CE" stroke-width="1.2"/>
            <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#2B2520">emeka-studio.vercel.app</text>
            <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#2B2520">${xmlEscape(spec.footerRight)}</text>
          </svg>`
        );

        await sharp(alabasterBg(W, H))
          .composite([
            { input: textOverlay, left: 0, top: 0 },
            { input: phone, left: 536, top: 274 },
          ])
          .png({ compressionLevel: 8 })
          .toFile(path.join(DIRS.post2, spec.file));
      }
    }

    // =========================================================
    // POST 3: HOW IT WORKS & TRANSPARENT PRICING (3 slides, 1080x1350)
    // =========================================================
    {
      const W = 1080;
      const H = 1350;

      const s1 = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="76" y="250" width="52" height="4" rx="2" fill="#E09158"/>
          <text x="76" y="294" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2.8" fill="#C8BEB3">FOR PLUMBERS · ROOFERS · HVAC SHOPS</text>

          <text x="76" y="420" font-family="${FONT}" font-size="64" font-weight="800" fill="#FAF9F6">See your new</text>
          <text x="76" y="498" font-family="${FONT}" font-size="64" font-weight="800" fill="#FAF9F6">mobile website</text>
          <text x="76" y="576" font-family="${FONT}" font-size="64" font-weight="800" fill="#E09158">before paying</text>
          <text x="76" y="654" font-family="${FONT}" font-size="64" font-weight="800" fill="#FAF9F6">a single dime.</text>

          <text x="76" y="742" font-family="${FONT}" font-size="27" fill="#DFD7CE">Why pay $3,000+ upfront to an agency</text>
          <text x="76" y="782" font-family="${FONT}" font-size="27" fill="#DFD7CE">before you even know what you are getting?</text>

          <rect x="76" y="858" width="440" height="72" rx="36" fill="#FAF9F6"/>
          <text x="296" y="903" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" fill="#2B2520">See how it works  &gt;</text>

          <line x1="76" y1="1244" x2="1004" y2="1244" stroke="#3B332C" stroke-width="1.2"/>
          <text x="76" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#FAF9F6">EMEKA OKOLI STUDIO</text>
          <text x="1004" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" fill="#C8BEB3">${HANDLE}</text>
        </svg>`
      );

      await sharp(obsidianBg(W, H))
        .composite([{ input: s1, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post3, "slide-1-hook.png"));

      const s2 = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="118" width="44" height="4" rx="2" fill="#2B2520"/>
          <text x="64" y="152" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#6E665C">HOW IT WORKS  ·  ALL OVER EMAIL</text>
          <text x="64" y="226" font-family="${FONT}" font-size="54" font-weight="800" fill="#181715">3 simple steps.</text>

          <rect x="64" y="294" width="952" height="232" rx="26" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <text x="106" y="362" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2" fill="#177A52">STEP 01  ·  PREVIEW FIRST</text>
          <text x="106" y="422" font-family="${FONT}" font-size="38" font-weight="800" fill="#181715">Inspect a Live Mockup</text>
          <text x="106" y="472" font-family="${FONT}" font-size="24" fill="#5A534B">Open a working mobile redesign on your own phone</text>
          <text x="106" y="502" font-family="${FONT}" font-size="24" fill="#5A534B">before paying anything. Not for you? Walk away.</text>

          <rect x="64" y="556" width="952" height="232" rx="26" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
          <text x="106" y="624" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2" fill="#B86B35">STEP 02  ·  NO PHONE CALLS</text>
          <text x="106" y="684" font-family="${FONT}" font-size="38" font-weight="800" fill="#181715">Send Tweaks Over Email</text>
          <text x="106" y="734" font-family="${FONT}" font-size="24" fill="#5A534B">No forced Zoom meetings between jobs. Reply with</text>
          <text x="106" y="764" font-family="${FONT}" font-size="24" fill="#5A534B">new wording or truck photos and I update it fast.</text>

          <rect x="64" y="818" width="952" height="232" rx="26" fill="#2B2520"/>
          <text x="106" y="886" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2" fill="#E09158">STEP 03  ·  48 HOURS</text>
          <text x="106" y="946" font-family="${FONT}" font-size="38" font-weight="800" fill="#FAF9F6">Go Live on Your Domain</text>
          <text x="106" y="996" font-family="${FONT}" font-size="24" fill="#DFD7CE">Your domain stays in your own registrar account.</text>
          <text x="106" y="1026" font-family="${FONT}" font-size="24" fill="#DFD7CE">We point two DNS records and you are live.</text>

          <text x="64" y="1282" font-family="${FONT}" font-size="19" font-weight="700" fill="#2B2520">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1282" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#6E665C">${HANDLE}</text>
        </svg>`
      );

      await sharp(alabasterBg(W, H))
        .composite([{ input: s2, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post3, "slide-2-steps.png"));

      const s3 = Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <rect x="64" y="118" width="44" height="4" rx="2" fill="#E09158"/>
          <text x="64" y="152" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#C8BEB3">PLAIN PRICING  ·  NO CATCH</text>
          <text x="64" y="230" font-family="${FONT}" font-size="56" font-weight="800" fill="#FAF9F6">Why it is only $450.</text>

          <rect x="64" y="294" width="952" height="634" rx="30" fill="#FAF9F6"/>
          <text x="116" y="380" font-family="${FONT}" font-size="19" font-weight="800" letter-spacing="1.6" fill="#6E665C">COMPLETE MOBILE REDESIGN</text>
          <text x="116" y="492" font-family="${FONT}" font-size="96" font-weight="800" fill="#2B2520">$450</text>
          <text x="372" y="482" font-family="${FONT}" font-size="30" font-weight="700" fill="#6E665C">flat setup</text>
          <text x="116" y="544" font-family="${FONT}" font-size="27" font-weight="700" fill="#177A52">+ $49 / month hosting &amp; small email edits</text>
          <line x1="116" y1="584" x2="964" y2="584" stroke="#DFD9CE" stroke-width="1.5"/>

          <text x="116" y="644" font-family="${FONT}" font-size="24" font-weight="600" fill="#181715">I work solo with no office rent or sales team, and earn</text>
          <text x="116" y="680" font-family="${FONT}" font-size="24" font-weight="600" fill="#181715">steady income from the $49/mo plan once you are live.</text>

          <text x="116" y="748" font-family="${FONT}" font-size="24" font-weight="700" fill="#2B2520">1. Custom mobile design built around your trade</text>
          <text x="116" y="798" font-family="${FONT}" font-size="24" font-weight="700" fill="#2B2520">2. 1-tap call bar and quote form straight to email</text>
          <text x="116" y="848" font-family="${FONT}" font-size="24" font-weight="700" fill="#2B2520">3. You keep your domain. Cancel hosting anytime.</text>

          <rect x="64" y="968" width="952" height="148" rx="26" fill="#E09158"/>
          <text x="540" y="1032" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="800" fill="#181715">Comment &quot;PREVIEW&quot; for yours</text>
          <text x="540" y="1078" text-anchor="middle" font-family="${FONT}" font-size="23" font-weight="600" fill="#2B2520">Or visit emeka-studio.vercel.app</text>

          <text x="64" y="1282" font-family="${FONT}" font-size="19" font-weight="700" fill="#FAF9F6">EMEKA OKOLI STUDIO</text>
          <text x="1016" y="1282" text-anchor="end" font-family="${FONT}" font-size="18" fill="#C8BEB3">${HANDLE}</text>
        </svg>`
      );

      await sharp(obsidianBg(W, H))
        .composite([{ input: s3, left: 0, top: 0 }])
        .png({ compressionLevel: 8 })
        .toFile(path.join(DIRS.post3, "slide-3-pricing.png"));
    }

    // =========================================================
    // 5 STORY HIGHLIGHT SLIDES (1080x1920, bottom clear for Link Sticker)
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
          sub: "1-tap call bar · Reviews up front · Fast load",
          bg: "obsidian",
        },
        {
          file: "story-2-demo-roofing.png",
          screen: screens.roofing,
          eyebrow: "LIVE DEMO 02 / 03  ·  ROOFING",
          headline: "Built for storm",
          accent: "inspection leads.",
          sub: "Clear quote flow · Project proof · Mobile-first",
          bg: "alabaster",
        },
        {
          file: "story-3-demo-hvac.png",
          screen: screens.hvac,
          eyebrow: "LIVE DEMO 03 / 03  ·  HVAC",
          headline: "Built for 24/7",
          accent: "AC dispatch.",
          sub: "Thumb-zone buttons · Fast booking · Clean layout",
          bg: "obsidian",
        },
      ];

      for (const sd of storyDemos) {
        const dark = sd.bg === "obsidian";
        const phone = await roundedPhoneBuffer(sd.screen, 488, 1056, 11);
        const ov = Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="218" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="${dark ? "#E09158" : "#B86B35"}">${xmlEscape(sd.eyebrow)}</text>
            <text x="540" y="294" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${dark ? "#FAF9F6" : "#181715"}">${xmlEscape(sd.headline)}</text>
            <text x="540" y="358" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${dark ? "#E09158" : "#144F54"}">${xmlEscape(sd.accent)}</text>
            <text x="540" y="410" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="600" fill="${dark ? "#DFD7CE" : "#5A534B"}">${xmlEscape(sd.sub)}</text>
            <text x="540" y="1592" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2" fill="${dark ? "#C8BEB3" : "#7A736A"}">TAP BELOW TO TEST IT LIVE</text>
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

      // Story 4: Before/After (anonymized)
      {
        const pBefore = await roundedPhoneBuffer(screens.beforeAnon, 396, 856, 9);
        const pAfter = await roundedPhoneBuffer(screens.hvac, 396, 856, 9);
        const ov = Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="220" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#B86B35">BEFORE &amp; AFTER  ·  MOBILE</text>
            <text x="540" y="298" text-anchor="middle" font-family="${FONT}" font-size="54" font-weight="800" fill="#181715">Same trade.</text>
            <text x="540" y="362" text-anchor="middle" font-family="${FONT}" font-size="54" font-weight="800" fill="#177A52">Way clearer on phones.</text>

            <rect x="136" y="424" width="260" height="44" rx="22" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.2"/>
            <text x="266" y="453" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" fill="#9E2A1E">BEFORE</text>

            <rect x="684" y="424" width="260" height="44" rx="22" fill="#E6F4EE" stroke="#A7D7C2" stroke-width="1.2"/>
            <text x="814" y="453" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" fill="#115C3E">AFTER</text>

            <circle cx="540" cy="924" r="36" fill="#2B2520"/>
            <path d="M527 924 L551 924 M543 914 L553 924 L543 934" fill="none" stroke="#FAF9F6" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

            <text x="540" y="1462" text-anchor="middle" font-family="${FONT}" font-size="25" font-weight="700" fill="#181715">See a live mockup of YOUR site first.</text>
            <text x="540" y="1592" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2" fill="#7A736A">DM &quot;PREVIEW&quot; OR TAP BELOW</text>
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

      // Story 5: Pricing / FAQ
      {
        const ov = Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="230" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#E09158">PRICING &amp; FAQ</text>
            <text x="540" y="310" text-anchor="middle" font-family="${FONT}" font-size="58" font-weight="800" fill="#FAF9F6">No surprises.</text>

            <rect x="76" y="378" width="928" height="250" rx="28" fill="#FAF9F6"/>
            <text x="128" y="458" font-family="${FONT}" font-size="22" font-weight="800" fill="#6E665C">FLAT SETUP</text>
            <text x="128" y="556" font-family="${FONT}" font-size="88" font-weight="800" fill="#2B2520">$450</text>
            <text x="372" y="544" font-family="${FONT}" font-size="30" font-weight="700" fill="#177A52">+ $49/mo hosting &amp; edits</text>
            <text x="128" y="598" font-family="${FONT}" font-size="22" fill="#5A534B">Cancel anytime · No contracts · Live in 48 hours</text>

            <rect x="76" y="666" width="928" height="224" rx="24" fill="#211C18" stroke="#3B332C" stroke-width="1.5"/>
            <text x="122" y="732" font-family="${FONT}" font-size="26" font-weight="800" fill="#E09158">Do I pay before seeing it?</text>
            <text x="122" y="786" font-family="${FONT}" font-size="24" fill="#DFD7CE">No. You open a live mockup on your phone first.</text>
            <text x="122" y="824" font-family="${FONT}" font-size="24" fill="#DFD7CE">Only pay if you like it and want it launched.</text>

            <rect x="76" y="920" width="928" height="224" rx="24" fill="#211C18" stroke="#3B332C" stroke-width="1.5"/>
            <text x="122" y="986" font-family="${FONT}" font-size="26" font-weight="800" fill="#E09158">Do I keep owning my domain?</text>
            <text x="122" y="1040" font-family="${FONT}" font-size="24" fill="#DFD7CE">Yes. It stays in your GoDaddy or Namecheap</text>
            <text x="122" y="1078" font-family="${FONT}" font-size="24" fill="#DFD7CE">account. We just point two DNS records to it.</text>

            <rect x="76" y="1174" width="928" height="224" rx="24" fill="#211C18" stroke="#3B332C" stroke-width="1.5"/>
            <text x="122" y="1240" font-family="${FONT}" font-size="26" font-weight="800" fill="#E09158">Do we need a sales call?</text>
            <text x="122" y="1294" font-family="${FONT}" font-size="24" fill="#DFD7CE">No calls. Everything runs over email around your</text>
            <text x="122" y="1332" font-family="${FONT}" font-size="24" fill="#DFD7CE">schedule. That is how setup stays at $450.</text>

            <text x="540" y="1592" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="2" fill="#C8BEB3">TAP BELOW FOR YOUR MOCKUP</text>
          </svg>`
        );
        await sharp(obsidianBg(W, H))
          .composite([{ input: ov, left: 0, top: 0 }])
          .png({ compressionLevel: 8 })
          .toFile(path.join(DIRS.stories, "story-5-pricing-faq.png"));
      }
    }

    // =========================================================
    // 4 ARCHITECTURAL STORY HIGHLIGHT COVERS (1080x1080 circle-safe)
    // =========================================================
    {
      const covers = [
        {
          file: "cover-live-demos.png",
          label: "DEMOS",
          icon: `<rect x="468" y="346" width="144" height="248" rx="28" fill="none" stroke="#FAF9F6" stroke-width="16"/>
                 <line x1="518" y1="546" x2="562" y2="546" stroke="#E09158" stroke-width="14" stroke-linecap="round"/>
                 <circle cx="540" cy="400" r="14" fill="#E09158"/>`,
        },
        {
          file: "cover-before-after.png",
          label: "BEFORE / AFTER",
          icon: `<rect x="404" y="366" width="112" height="208" rx="18" fill="none" stroke="#C8BEB3" stroke-width="14"/>
                 <rect x="564" y="366" width="112" height="208" rx="18" fill="none" stroke="#E09158" stroke-width="14"/>
                 <path d="M494 470 L586 470 M562 444 L588 470 L562 496" fill="none" stroke="#FAF9F6" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`,
        },
        {
          file: "cover-pricing.png",
          label: "PRICING",
          icon: `<circle cx="540" cy="470" r="118" fill="none" stroke="#E09158" stroke-width="14"/>
                 <text x="540" y="518" text-anchor="middle" font-family="${SERIF}" font-size="146" font-weight="400" fill="#FAF9F6">$</text>`,
        },
        {
          file: "cover-how-it-works.png",
          label: "HOW IT WORKS",
          icon: `<line x1="428" y1="406" x2="652" y2="406" stroke="#FAF9F6" stroke-width="16" stroke-linecap="round"/>
                 <line x1="428" y1="474" x2="612" y2="474" stroke="#E09158" stroke-width="16" stroke-linecap="round"/>
                 <line x1="428" y1="542" x2="572" y2="542" stroke="#FAF9F6" stroke-width="16" stroke-linecap="round"/>`,
        },
      ];

      for (const c of covers) {
        const svg = Buffer.from(
          `<svg width="1080" height="1080" xmlns="http://www.w3.org/2000/svg">
            <rect width="1080" height="1080" fill="#2B2520"/>
            <circle cx="540" cy="540" r="468" fill="none" stroke="#E09158" stroke-opacity="0.22" stroke-width="4"/>
            ${c.icon}
            <text x="540" y="716" text-anchor="middle" font-family="${FONT}" font-size="38" font-weight="700" letter-spacing="5" fill="#DFD7CE">${xmlEscape(c.label)}</text>
          </svg>`
        );
        await sharp(svg)
          .png({ compressionLevel: 8 })
          .toFile(path.join(DIRS.covers, c.file));
      }
    }

    console.log(`\nInstagram & Brand Pack complete! Saved under: ${OUT_ROOT} and ${BRAND_DIR}\n`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

generateAll().catch((err) => {
  console.error(`\n[generate-ig-pack] ERROR: ${err.message}\n`);
  process.exit(1);
});
