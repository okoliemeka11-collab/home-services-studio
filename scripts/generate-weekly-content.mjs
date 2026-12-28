import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const ROOT = process.cwd();
const FB_DIR = path.join(ROOT, "ops", "marketing", "facebook-pack");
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
    const s = net.createServer();
    s.unref();
    s.on("error", reject);
    s.listen(0, "127.0.0.1", () => {
      const addr = s.address();
      s.close(() => resolve(addr.port));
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
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-wk-"));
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
    await sleep(3000);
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
      <text x="645" y="118" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="#5A554E">(555) •••-••••</text>

      <!-- Redact city word "Cary" cleanly -->
      <rect x="492" y="510" width="250" height="108" rx="14" fill="#D9702A" fill-opacity="0.98"/>
      <text x="617" y="583" text-anchor="middle" font-family="${FONT}" font-size="60" font-weight="800" fill="#FFE8CC">Local</text>

      <!-- Complete patch over left truck door text sliver -->
      <rect x="0" y="880" width="68" height="140" fill="#A6A6A6" fill-opacity="0.96"/>

      <!-- Frosted privacy bar over lower copy containing company name -->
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
          <feDropShadow dx="0" dy="18" stdDeviation="16" flood-color="#141311" flood-opacity="0.24"/>
          <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#141311" flood-opacity="0.12"/>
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
          <stop offset="0%" stop-color="#1D1B18"/>
          <stop offset="100%" stop-color="#0F0E0C"/>
        </linearGradient>
        <radialGradient id="glow" cx="85%" cy="15%" r="55%">
          <stop offset="0%" stop-color="#D96B27" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#0F0E0C" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#ob)"/>
      <rect width="${W}" height="${H}" fill="url(#glow)"/>
      <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="28" fill="none" stroke="#2E2B27" stroke-width="1.5"/>
    </svg>`
  );
}

function encodeReelWithXfade(scenePaths, durations, outPath, fadeSec = 0.35) {
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    throw new Error(`ffmpeg-static binary missing at: ${ffmpegPath}`);
  }
  const args = ["-y"];
  scenePaths.forEach((p, idx) => {
    args.push(
      "-loop",
      "1",
      "-t",
      durations[idx].toFixed(2),
      "-framerate",
      "30",
      "-i",
      p
    );
  });

  // Build smooth xfade filter chain
  const parts = [];
  let prev = "[0:v]";
  let cumulative = durations[0];
  for (let i = 1; i < scenePaths.length; i += 1) {
    const offset = (cumulative - fadeSec).toFixed(2);
    const outLabel = i === scenePaths.length - 1 ? "[vout]" : `[v${i}]`;
    parts.push(
      `${prev}[${i}:v]xfade=transition=fade:duration=${fadeSec.toFixed(
        2
      )}:offset=${offset}${outLabel}`
    );
    prev = outLabel;
    cumulative = cumulative - fadeSec + durations[i];
  }

  // Ensure exact 1080x1920 yuv420p H.264 stream with faststart for IG/FB Reels
  const filterGraph = `${parts.join(";")}`;
  args.push(
    "-filter_complex",
    filterGraph,
    "-map",
    "[vout]",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    "21",
    "-pix_fmt",
    "yuv420p",
    "-r",
    "30",
    "-movflags",
    "+faststart",
    "-an",
    outPath
  );

  const res = spawnSync(ffmpegPath, args, { stdio: "pipe", encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`ffmpeg failed (${res.status}): ${res.stderr.slice(-800)}`);
  }
  return cumulative;
}

async function generateFacebookCover(screens) {
  fs.mkdirSync(FB_DIR, { recursive: true });
  const W = 1640;
  const H = 624;

  const pLeft = await roundedPhoneBuffer(screens.plumbing, 174, 376, 6);
  const pMid = await roundedPhoneBuffer(screens.hvac, 204, 442, 7);
  const pRight = await roundedPhoneBuffer(screens.roofing, 174, 376, 6);

  const bg = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fbBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E1C18"/>
          <stop offset="100%" stop-color="#0F0E0C"/>
        </linearGradient>
        <radialGradient id="fbGlow" cx="76%" cy="50%" r="45%">
          <stop offset="0%" stop-color="#D96B27" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#0F0E0C" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#fbBg)"/>
      <rect width="${W}" height="${H}" fill="url(#fbGlow)"/>
      <rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="20" fill="none" stroke="#2F2B26" stroke-width="1.5"/>

      <!-- Centered inside mobile + desktop FB safe zone (x=180..1460) -->
      <rect x="180" y="136" width="46" height="4" rx="2" fill="#F09A5E"/>
      <text x="180" y="170" font-family="${FONT}" font-size="15" font-weight="800" letter-spacing="2.8" fill="#B8AFA3">EMEKA OKOLI STUDIO  ·  PLUMBING · ROOFING · HVAC</text>
      <text x="180" y="246" font-family="${FONT}" font-size="56" font-weight="800" fill="#F8F6F1">Mobile-First Websites</text>
      <text x="180" y="312" font-family="${FONT}" font-size="56" font-weight="800" fill="#F09A5E">Built to Ring Your Phone.</text>
      <text x="180" y="370" font-family="${FONT}" font-size="24" font-weight="500" fill="#D5CEC4">Free live preview first — $450 flat setup · Live in 48 hours</text>

      <!-- CTA pill -->
      <rect x="180" y="410" width="380" height="60" rx="30" fill="#F8F6F1"/>
      <text x="370" y="449" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="800" fill="#181715">emeka-studio.vercel.app  →</text>
    </svg>`
  );

  const outPath = path.join(FB_DIR, "fb-cover-1640x624.png");
  await sharp(bg)
    .composite([
      { input: pLeft, left: 954, top: 112 },
      { input: pRight, left: 1244, top: 112 },
      { input: pMid, left: 1084, top: 76 },
    ])
    .png({ compressionLevel: 8 })
    .toFile(outPath);
  return outPath;
}

async function generateReel1(screens, tmpDir, outPath) {
  const W = 1080;
  const H = 1920;
  const scenes = [];

  // Scene 1: Obsidian Hook (Control — Roast / Makeover)
  const s1 = path.join(tmpDir, "r1-s1.png");
  await sharp(obsidianBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="86" y="460" width="62" height="6" rx="3" fill="#F09A5E"/>
            <text x="86" y="516" font-family="${FONT}" font-size="24" font-weight="800" letter-spacing="3.5" fill="#B8AFA3">MOBILE AUDIT  ·  01 / 04</text>
            <text x="86" y="670" font-family="${FONT}" font-size="88" font-weight="800" fill="#F8F6F1">Why this</text>
            <text x="86" y="772" font-family="${FONT}" font-size="88" font-weight="800" fill="#F09A5E">HVAC site</text>
            <text x="86" y="874" font-family="${FONT}" font-size="88" font-weight="800" fill="#F8F6F1">loses calls</text>
            <text x="86" y="976" font-family="${FONT}" font-size="88" font-weight="800" fill="#F8F6F1">on Google</text>
            <text x="86" y="1078" font-family="${FONT}" font-size="88" font-weight="800" fill="#F8F6F1">Maps.</text>
            <rect x="86" y="1168" width="520" height="84" rx="42" fill="#F8F6F1"/>
            <text x="346" y="1220" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="800" fill="#181715">Watch the 15-sec fix  →</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s1);
  scenes.push(s1);

  // Scene 2: Anonymized BEFORE frame with red audit badges
  const s2 = path.join(tmpDir, "r1-s2.png");
  const pBeforeLarge = await roundedPhoneBuffer(screens.beforeAnon, 488, 1056, 11);
  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="330" y="190" width="420" height="54" rx="27" fill="#FDECEB" stroke="#EABCB8" stroke-width="2"/>
            <circle cx="372" cy="217" r="8" fill="#C93B2B"/>
            <text x="556" y="226" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="1.4" fill="#9E2A1E">BEFORE  ·  LEGACY SITE</text>
            <text x="540" y="330" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="#181715">Overlapping headline</text>
            <text x="540" y="392" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="#C93B2B">&amp; zero clear focus.</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
      { input: pBeforeLarge, left: 261, top: 432 },
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="110" y="1584" width="860" height="114" rx="24" fill="#181715"/>
            <text x="540" y="1654" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#F8F6F1">Panicked callers hit Back in under 3 seconds.</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s2);
  scenes.push(s2);

  // Scene 3: Side-by-Side Shock Reveal
  const s3 = path.join(tmpDir, "r1-s3.png");
  const pB = await roundedPhoneBuffer(screens.beforeAnon, 404, 874, 9);
  const pA = await roundedPhoneBuffer(screens.hvac, 404, 874, 9);
  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="274" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="3" fill="#6E665C">SIDE-BY-SIDE  ·  390×844</text>
            <text x="540" y="366" text-anchor="middle" font-family="${FONT}" font-size="60" font-weight="800" fill="#181715">Same trade.</text>
            <text x="540" y="438" text-anchor="middle" font-family="${FONT}" font-size="60" font-weight="800" fill="#177A52">Instant 1-tap calls.</text>

            <rect x="128" y="498" width="268" height="46" rx="23" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.5"/>
            <text x="262" y="529" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="800" fill="#9E2A1E">BEFORE</text>

            <rect x="684" y="498" width="268" height="46" rx="23" fill="#E6F4EE" stroke="#A7D7C2" stroke-width="1.5"/>
            <text x="818" y="529" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="800" fill="#115C3E">AFTER</text>

            <circle cx="540" cy="1006" r="40" fill="#181715"/>
            <path d="M525 1006 L553 1006 M544 994 L556 1006 L544 1018" fill="none" stroke="#F8F6F1" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
      { input: pB, left: 26, top: 560 },
      { input: pA, left: 584, top: 560 },
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="1590" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" fill="#181715">Built for thumbs, urgency &amp; fast cellular load.</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s3);
  scenes.push(s3);

  // Scene 4: Full AFTER Showcase
  const s4 = path.join(tmpDir, "r1-s4.png");
  const pAfterLarge = await roundedPhoneBuffer(screens.hvac, 488, 1056, 11);
  await sharp(obsidianBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="310" y="190" width="460" height="54" rx="27" fill="#143D2C" stroke="#2D7D5B" stroke-width="2"/>
            <circle cx="352" cy="217" r="8" fill="#6CE0A9"/>
            <text x="556" y="226" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="1.4" fill="#A9F0CF">AFTER  ·  MOBILE-FIRST</text>
            <text x="540" y="330" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="#F8F6F1">Thumb-zone Call CTA</text>
            <text x="540" y="392" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="#F09A5E">right above the fold.</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
      { input: pAfterLarge, left: 261, top: 432 },
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="1624" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#F8F6F1">1-Tap Call  ·  Reviews Up Front  ·  Live Form</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s4);
  scenes.push(s4);

  // Scene 5: CTA Card ("Comment PREVIEW")
  const s5 = path.join(tmpDir, "r1-s5.png");
  await sharp(obsidianBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="540" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" letter-spacing="3.2" fill="#B8AFA3">FREE MOBILE MOCKUP  ·  $0 RISK</text>
            <text x="540" y="684" text-anchor="middle" font-family="${FONT}" font-size="76" font-weight="800" fill="#F8F6F1">Want to see</text>
            <text x="540" y="778" text-anchor="middle" font-family="${FONT}" font-size="76" font-weight="800" fill="#F8F6F1">YOUR site fixed?</text>

            <rect x="120" y="886" width="840" height="214" rx="34" fill="#D96B27"/>
            <text x="540" y="974" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#FFF1E6">COMMENT</text>
            <text x="540" y="1058" text-anchor="middle" font-family="${FONT}" font-size="82" font-weight="800" letter-spacing="4" fill="#FFFFFF">&quot;PREVIEW&quot;</text>

            <text x="540" y="1210" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="700" fill="#F8F6F1">I&apos;ll DM you a free mockup first.</text>
            <text x="540" y="1266" text-anchor="middle" font-family="${FONT}" font-size="28" fill="#C9C2B8">$450 flat only if you love it · Live in 48 hrs</text>
            <text x="540" y="1580" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" letter-spacing="2" fill="#B8AFA3">EMEKA OKOLI STUDIO  ·  @okoli.emeka11</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s5);
  scenes.push(s5);

  const dur = encodeReelWithXfade(scenes, [3.0, 4.5, 4.5, 3.5, 3.8], outPath, 0.35);
  return { durationSec: dur, scenePaths: scenes };
}

async function generateReel2(screens, tmpDir, outPath) {
  const W = 1080;
  const H = 1920;
  const scenes = [];

  // Scene 1: Challenger Hook (Alabaster + Terracotta — 3-Second Test)
  const s1 = path.join(tmpDir, "r2-s1.png");
  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="86" y="450" width="62" height="6" rx="3" fill="#C94B2A"/>
            <text x="86" y="506" font-family="${FONT}" font-size="24" font-weight="800" letter-spacing="3.5" fill="#6E665C">CONTRACTOR CHECKLIST</text>
            <text x="86" y="654" font-family="${FONT}" font-size="82" font-weight="800" fill="#181715">The 3-Second</text>
            <text x="86" y="752" font-family="${FONT}" font-size="82" font-weight="800" fill="#C94B2A">Google Maps</text>
            <text x="86" y="850" font-family="${FONT}" font-size="82" font-weight="800" fill="#181715">Test.</text>
            <text x="86" y="958" font-family="${FONT}" font-size="38" font-weight="700" fill="#5A534B">Most local trade sites fail</text>
            <text x="86" y="1010" font-family="${FONT}" font-size="38" font-weight="700" fill="#5A534B">at least 2 out of 3.</text>
            <rect x="86" y="1126" width="500" height="84" rx="42" fill="#181715"/>
            <text x="336" y="1178" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="800" fill="#F8F6F1">Check your site now  →</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s1);
  scenes.push(s1);

  const checks = [
    {
      file: "r2-s2.png",
      screen: screens.plumbing,
      num: "CHECK 01 / 03",
      line1: "1-tap call button",
      line2: "without scrolling?",
      bg: "obsidian",
      accent: "#6CE0A9",
      note: "Emergency plumbing callers won't hunt for your number.",
    },
    {
      file: "r2-s3.png",
      screen: screens.roofing,
      num: "CHECK 02 / 03",
      line1: "Reviews & license",
      line2: "visible right away?",
      bg: "alabaster",
      accent: "#C94B2A",
      note: "Trust badges above the fold stop storm-lead bounce.",
    },
    {
      file: "r2-s4.png",
      screen: screens.hvac,
      num: "CHECK 03 / 03",
      line1: "Zero popups blocking",
      line2: "your booking button?",
      bg: "obsidian",
      accent: "#F09A5E",
      note: "Cookie & discount popups kill 24/7 AC repair calls.",
    },
  ];

  for (const c of checks) {
    const p = await roundedPhoneBuffer(c.screen, 480, 1038, 10);
    const out = path.join(tmpDir, c.file);
    const dark = c.bg === "obsidian";
    await sharp(dark ? obsidianBg(W, H) : alabasterBg(W, H))
      .composite([
        {
          input: Buffer.from(
            `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
              <text x="540" y="220" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" letter-spacing="3.5" fill="${c.accent}">${xmlEscape(c.num)}</text>
              <text x="540" y="318" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${dark ? "#F8F6F1" : "#181715"}">${xmlEscape(c.line1)}</text>
              <text x="540" y="384" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${c.accent}">${xmlEscape(c.line2)}</text>
            </svg>`
          ),
          left: 0,
          top: 0,
        },
        { input: p, left: 266, top: 432 },
        {
          input: Buffer.from(
            `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
              <text x="540" y="1622" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" fill="${dark ? "#E8E2D8" : "#181715"}">${xmlEscape(c.note)}</text>
            </svg>`
          ),
          left: 0,
          top: 0,
        },
      ])
      .png()
      .toFile(out);
    scenes.push(out);
  }

  // Scene 5: CTA Card
  const s5 = path.join(tmpDir, "r2-s5.png");
  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="540" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" letter-spacing="3.2" fill="#6E665C">FREE PREVIEW  ·  $0 UPFRONT</text>
            <text x="540" y="684" text-anchor="middle" font-family="${FONT}" font-size="74" font-weight="800" fill="#181715">Pass all 3 tests</text>
            <text x="540" y="778" text-anchor="middle" font-family="${FONT}" font-size="74" font-weight="800" fill="#177A52">in 48 hours.</text>

            <rect x="120" y="886" width="840" height="214" rx="34" fill="#181715"/>
            <text x="540" y="974" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#D5CEC4">COMMENT</text>
            <text x="540" y="1058" text-anchor="middle" font-family="${FONT}" font-size="82" font-weight="800" letter-spacing="4" fill="#F09A5E">&quot;PREVIEW&quot;</text>

            <text x="540" y="1210" text-anchor="middle" font-family="${FONT}" font-size="32" font-weight="700" fill="#181715">I&apos;ll DM you a free mobile mockup.</text>
            <text x="540" y="1266" text-anchor="middle" font-family="${FONT}" font-size="28" fill="#5A534B">$450 flat only if you love it · Zero sales calls</text>
            <text x="540" y="1580" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" letter-spacing="2" fill="#6E665C">EMEKA OKOLI STUDIO  ·  @okoli.emeka11</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s5);
  scenes.push(s5);

  const dur = encodeReelWithXfade(scenes, [3.0, 3.6, 3.6, 3.2, 3.8], outPath, 0.35);
  return { durationSec: dur, scenePaths: scenes };
}

async function generateCarousel(screens, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const W = 1080;
  const H = 1350;

  // Slide 1: Hook
  await sharp(obsidianBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="76" y="236" width="52" height="4" rx="2" fill="#F09A5E"/>
            <text x="76" y="280" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#B8AFA3">WEEK 01  ·  CONTRACTOR MOBILE GUIDE</text>
            <text x="76" y="422" font-family="${FONT}" font-size="68" font-weight="800" fill="#F8F6F1">3 Mobile</text>
            <text x="76" y="506" font-family="${FONT}" font-size="68" font-weight="800" fill="#F09A5E">Mistakes</text>
            <text x="76" y="590" font-family="${FONT}" font-size="68" font-weight="800" fill="#F8F6F1">Costing You</text>
            <text x="76" y="674" font-family="${FONT}" font-size="68" font-weight="800" fill="#F8F6F1">Urgent Calls.</text>
            <text x="76" y="766" font-family="${FONT}" font-size="28" fill="#CFC8BE">Plumbing · Roofing · HVAC</text>
            <rect x="76" y="844" width="430" height="72" rx="36" fill="#F8F6F1"/>
            <text x="291" y="889" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" fill="#181715">See the Before &amp; After  →</text>
            <line x1="76" y1="1244" x2="1004" y2="1244" stroke="#2E2B27" stroke-width="1.2"/>
            <text x="76" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#F8F6F1">EMEKA OKOLI STUDIO</text>
            <text x="1004" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" fill="#B8AFA3">@okoli.emeka11</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, "slide-1-hook.png"));

  // Slide 2: Anonymized Before vs Red River Plumbing After
  const pBefore = await roundedPhoneBuffer(screens.beforeAnon, 356, 770, 9);
  const pAfter = await roundedPhoneBuffer(screens.plumbing, 356, 770, 9);
  await sharp(alabasterBg(W, H))
    .composite([
      { input: pBefore, left: 55, top: 382 },
      { input: pAfter, left: 603, top: 382 },
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="64" y="158" width="44" height="4" rx="2" fill="#181715"/>
            <text x="64" y="188" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#6E665C">SIDE-BY-SIDE  ·  ANONYMIZED</text>
            <text x="64" y="246" font-family="${FONT}" font-size="48" font-weight="800" fill="#181715">Cluttered vs.</text>
            <text x="64" y="302" font-family="${FONT}" font-size="48" font-weight="800" fill="#144F54">Built for Fast Calls.</text>

            <rect x="128" y="338" width="276" height="40" rx="20" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.2"/>
            <text x="266" y="364" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#9E2A1E">BEFORE  ·  Hard to Scan</text>

            <rect x="676" y="338" width="276" height="40" rx="20" fill="#E3F2F3" stroke="#9AC8CC" stroke-width="1.2"/>
            <text x="814" y="364" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#144F54">AFTER  ·  1-Tap Call Bar</text>

            <circle cx="540" cy="790" r="34" fill="#181715"/>
            <path d="M527 790 L551 790 M543 780 L553 790 L543 800" fill="none" stroke="#F8F6F1" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

            <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#DFD9CE" stroke-width="1.2"/>
            <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#181715">EMEKA OKOLI STUDIO</text>
            <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#6E665C">SWIPE TO FIX YOURS  →</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, "slide-2-before-after.png"));

  // Slide 3: CTA
  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="254" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#C94B2A">FIX ALL 3 WITH $0 RISK</text>
            <text x="540" y="346" text-anchor="middle" font-family="${FONT}" font-size="58" font-weight="800" fill="#181715">See your new site</text>
            <text x="540" y="416" text-anchor="middle" font-family="${FONT}" font-size="58" font-weight="800" fill="#177A52">before paying $1.</text>

            <rect x="96" y="490" width="888" height="292" rx="30" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
            <text x="148" y="570" font-family="${FONT}" font-size="27" font-weight="700" fill="#181715">✓   1-tap click-to-call bar in the thumb zone</text>
            <text x="148" y="632" font-family="${FONT}" font-size="27" font-weight="700" fill="#181715">✓   Zero popup spam blocking your quote button</text>
            <text x="148" y="694" font-family="${FONT}" font-size="27" font-weight="700" fill="#181715">✓   $450 flat setup + $49/mo · Own your domain</text>
            <text x="148" y="746" font-family="${FONT}" font-size="23" font-weight="600" fill="#6E665C">Live in 48 hours · Zero sales calls needed</text>

            <rect x="96" y="846" width="888" height="196" rx="28" fill="#181715"/>
            <text x="540" y="924" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="700" fill="#D5CEC4">COMMENT</text>
            <text x="540" y="1002" text-anchor="middle" font-family="${FONT}" font-size="68" font-weight="800" letter-spacing="4" fill="#F09A5E">&quot;PREVIEW&quot;</text>

            <text x="540" y="1126" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="600" fill="#5A534B">I&apos;ll DM you a free mobile mockup link.</text>

            <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#DFD9CE" stroke-width="1.2"/>
            <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#181715">emeka-studio.vercel.app</text>
            <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" fill="#6E665C">@okoli.emeka11</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, "slide-3-cta.png"));
}

function writeSchedule(weekDir, weekLabel, r1Dur, r2Dur) {
  const md = `# Week ${weekLabel} — IG + FB Cross-Posting Schedule (Meta Business Suite)

All assets below are **strictly anonymized** (zero real prospect names, logos, phone numbers, or cities) and cross-post cleanly to **\`@okoli.emeka11\`** (Instagram) AND **\`Emeka Okoli Studio\`** (Facebook Page) via **Meta Business Suite**.

---

## Tuesday — Reel #1 (\`control\` Hook · \`${r1Dur.toFixed(1)}s\` H.264 \`1080×1920\`)
* **File:** \`reel-1-roast-makeover.mp4\`
* **Schedule Time:** **\`1:00 PM UK\`** *(\`8:00 AM\` US Eastern / \`7:00 AM\` US Central)*
* **ManyChat Trigger:** Comment **\`PREVIEW\`**
* **Caption:**
\`\`\`
Why this HVAC site loses emergency calls on Google Maps 👇

Panicked homeowners tap the next shop in under 3 seconds when a headline overlaps, buttons are tiny, or popups block the screen.

Here's the clean mobile-first fix:
• 1-tap call bar right in the thumb zone
• Clear headline & reviews above the fold
• Fast quote form with zero clutter

Want a free mobile mockup of YOUR site first ($0 upfront, $450 flat only if you love it)?

Comment "PREVIEW" below and I'll DM you!

#hvacbusiness #plumbingbusiness #roofingcontractor #contractormarketing #webdesignforcontractors #localbusinessowner #homeservices
\`\`\`

---

## Thursday — Carousel (\`3 Slides\` · \`4:5\` \`1080×1350\`)
* **Files:** \`carousel-before-after/slide-1-hook.png\`, \`slide-2-before-after.png\`, \`slide-3-cta.png\`
* **Schedule Time:** **\`1:00 PM UK\`**
* **ManyChat Trigger:** Comment **\`PREVIEW\`**
* **Caption:**
\`\`\`
3 mobile mistakes costing plumbers, roofers & HVAC pros urgent calls every week.

Swipe to see a real anonymized layout side-by-side with a mobile-first redesign built for thumb-zone calling.

No agency retainers. No forced Zoom calls. Free preview first — $450 flat + $49/mo only if you want it live in 48 hrs.

Comment "PREVIEW" and I'll DM you a free mockup link.

#plumbing #roofing #hvac #tradesman #smallbusinesswebsite #contractorlife #mobilefirstdesign
\`\`\`

---

## Saturday — Reel #2 (\`challenger\` Hook · \`${r2Dur.toFixed(1)}s\` H.264 \`1080×1920\`)
* **File:** \`reel-2-3-second-rule.mp4\`
* **Schedule Time:** **\`3:00 PM UK\`** *(\`10:00 AM\` US Eastern — weekend owner scroll window)*
* **Experiment Tag (Agent 11):** **\`challenger\` — 3-Second Google Maps Checklist Test**
* **ManyChat Trigger:** Comment **\`PREVIEW\`**
* **Caption:**
\`\`\`
The 3-Second Google Maps Test (most local contractor sites fail at least 2 of 3) 👇

1. 1-tap call button without scrolling?
2. Reviews & license visible right away?
3. Zero popups blocking your booking button?

Fail even one and urgent leak/AC callers hit Back and call the next shop on the list.

Comment "PREVIEW" and I'll mock up a cleaner mobile version of your site for free ($0 risk).

#hvaclife #roofinglife #plumberlife #smallbusinessowner #homeimprovementcontractor #webdesign #tradesbusiness
\`\`\`
`;
  fs.writeFileSync(path.join(weekDir, "SCHEDULE.md"), md, "utf8");
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const weekNum = String(args.week || "01").padStart(2, "0");
  const weekDir = path.join(ROOT, "ops", "marketing", "weekly", `week-${weekNum}`);
  const carouselDir = path.join(weekDir, "carousel-before-after");
  fs.mkdirSync(carouselDir, { recursive: true });

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-weekly-"));
  const screens = {
    beforeAnon: path.join(tmpDir, "before-anon.png"),
    plumbing: path.join(tmpDir, "plumbing.png"),
    roofing: path.join(tmpDir, "roofing.png"),
    hvac: path.join(tmpDir, "hvac.png"),
  };

  try {
    console.log(`\n=== Generating Week ${weekNum} Content Factory + FB Cover ===`);
    console.log("1. Anonymizing legacy BEFORE screenshot...");
    await createAnonymizedBefore(BEFORE_SRC, screens.beforeAnon);

    console.log("2. Capturing 3 live Vercel demos at 390x844 (2x Retina)...");
    await withChrome(async (port) => {
      for (const [k, url] of Object.entries(DEMO_URLS)) {
        console.log(`   - ${k}: ${url}`);
        await captureDemo(port, url, screens[k]);
      }
    });

    console.log("3. Rendering Facebook Page cover (1640x624)...");
    const fbCoverPath = await generateFacebookCover(screens);
    console.log(`   Saved: ${fbCoverPath}`);

    console.log("4. Rendering Week Carousel (4:5, 3 anonymized slides)...");
    await generateCarousel(screens, carouselDir);

    console.log("5. Encoding Reel #1 (Control — Roast Makeover)...");
    const r1Path = path.join(weekDir, "reel-1-roast-makeover.mp4");
    const r1 = await generateReel1(screens, tmpDir, r1Path);
    console.log(
      `   Saved: ${r1Path} (${(fs.statSync(r1Path).size / 1024 / 1024).toFixed(2)} MB, ${r1.durationSec.toFixed(1)}s)`
    );

    console.log("6. Encoding Reel #2 (Challenger — 3-Second Test)...");
    const r2Path = path.join(weekDir, "reel-2-3-second-rule.mp4");
    const r2 = await generateReel2(screens, tmpDir, r2Path);
    console.log(
      `   Saved: ${r2Path} (${(fs.statSync(r2Path).size / 1024 / 1024).toFixed(2)} MB, ${r2.durationSec.toFixed(1)}s)`
    );

    writeSchedule(weekDir, weekNum, r1.durationSec, r2.durationSec);
    console.log(`\nWeek ${weekNum} Content Factory complete!\n  Folder: ${weekDir}\n`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(`\n[generate-weekly-content] ERROR: ${err.message}\n`);
  process.exit(1);
});
