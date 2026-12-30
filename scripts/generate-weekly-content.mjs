import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";
import sharp from "sharp";

const ROOT = process.cwd();
const FB_DIR = path.join(ROOT, "ops", "marketing", "facebook-pack");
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
  send(method, params = {}, timeoutMs = 35000) {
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

async function captureDemoAndTall(port, url, outPath, tallOutPath) {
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

    // 1. Standard hero capture (780x1688)
    const shot = await cdp.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
    });
    await sharp(Buffer.from(shot.data, "base64"))
      .resize(780, 1688, { fit: "cover", position: "top" })
      .png()
      .toFile(outPath);

    // 2. Tall scroll capture (780x2600) by stitching real scrolled viewport bands
    // so sticky elements stay clean and we get genuine below-the-fold page content.
    const totalHeightExpr = await cdp.send("Runtime.evaluate", {
      expression: "Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)",
      returnByValue: true,
    });
    const maxScroll = Math.max(0, (totalHeightExpr?.result?.value || 2000) - 844);
    const bandCount = 3;
    const step = Math.min(720, Math.round(maxScroll / (bandCount - 1 || 1)));
    const bands = [];
    for (let i = 0; i < bandCount; i += 1) {
      const y = i === 0 ? 0 : Math.min(maxScroll, i * step);
      await cdp.send("Runtime.evaluate", {
        expression: `window.scrollTo(0, ${y});`,
      });
      await sleep(650);
      await hidePreviewBanner(cdp);
      // Force opacity on any scroll-reveal elements for clean crisp scrolling
      await cdp.send("Runtime.evaluate", {
        expression: `
          document.querySelectorAll('[style*="opacity"]').forEach(el => {
            if (parseFloat(el.style.opacity) < 0.8) el.style.opacity = '1';
          });
        `,
      });
      const bShot = await cdp.send("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
      });
      const buf = await sharp(Buffer.from(bShot.data, "base64"))
        .resize(780, 1688, { fit: "cover", position: "top" })
        .png()
        .toBuffer();
      bands.push({ buf, y: Math.round(y * 2) });
    }
    const tallH = Math.max(2400, (bands[bands.length - 1].y || 0) + 1688);
    // Stitch top band full + lower bands below the sticky top area (crop top 140px on lower bands to avoid doubled headers)
    const composites = [{ input: bands[0].buf, left: 0, top: 0 }];
    for (let i = 1; i < bands.length; i += 1) {
      const cropTop = 140;
      const sliced = await sharp(bands[i].buf)
        .extract({ left: 0, top: cropTop, width: 780, height: 1688 - cropTop })
        .toBuffer();
      const destY = Math.min(tallH - (1688 - cropTop), Math.max(bands[i].y + cropTop, i * 1100));
      composites.push({ input: sliced, left: 0, top: destY });
    }
    const actualTallH = Math.min(
      2900,
      Math.max(...composites.map((c, idx) => c.top + (idx === 0 ? 1688 : 1548)))
    );
    await sharp({
      create: {
        width: 780,
        height: actualTallH,
        channels: 4,
        background: { r: 24, g: 23, b: 21, alpha: 1 },
      },
    })
      .composite(composites)
      .png()
      .toFile(tallOutPath);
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
        <radialGradient id="glow" cx="85%" cy="15%" r="55%">
          <stop offset="0%" stop-color="#E09158" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#14110F" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#ob)"/>
      <rect width="${W}" height="${H}" fill="url(#glow)"/>
      <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="28" fill="none" stroke="#3B332C" stroke-width="1.5"/>
    </svg>`
  );
}

/**
 * Pure-Node royalty-free stereo WAV synthesizer (48kHz, 16-bit PCM).
 * Produces a calm, warm Rhodes-style chord bed + subtle crisp transition chimes
 * so Instagram and Facebook Reels NEVER get flagged "Video has no audio".
 */
function generateAmbientWav(outPath, durationSec, cueTimesSec = []) {
  const sampleRate = 48000;
  const numSamples = Math.ceil(durationSec * sampleRate);
  const numChannels = 2;
  const bytesPerSample = 2;
  const dataSize = numSamples * numChannels * bytesPerSample;
  const buf = Buffer.alloc(44 + dataSize);

  // WAV header
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + dataSize, 4);
  buf.write("WAVE", 8);
  buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(numChannels, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * numChannels * bytesPerSample, 28);
  buf.writeUInt16LE(numChannels * bytesPerSample, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(dataSize, 40);

  // Warm studio chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj7)
  const chords = [
    [174.61, 220.0, 261.63, 329.63],
    [164.81, 196.0, 246.94, 293.66],
    [146.83, 174.61, 220.0, 261.63],
    [130.81, 196.0, 246.94, 329.63],
  ];
  const chordLen = 4.2;

  for (let i = 0; i < numSamples; i += 1) {
    const t = i / sampleRate;
    const chordIdx = Math.floor(t / chordLen) % chords.length;
    const chordLocal = t % chordLen;
    const chord = chords[chordIdx];

    // Smooth attack and gentle tail envelope per chord
    const atk = Math.min(1, chordLocal / 0.35);
    const rel = Math.min(1, Math.max(0, (chordLen - chordLocal) / 0.65));
    const padEnv = atk * rel * (0.72 + 0.28 * Math.exp(-chordLocal * 1.1));

    // Master fade in/out
    const mIn = Math.min(1, t / 0.35);
    const mOut = Math.min(1, Math.max(0, (durationSec - t) / 0.9));
    const masterEnv = mIn * mOut;

    let left = 0;
    let right = 0;
    for (let n = 0; n < chord.length; n += 1) {
      const f = chord[n];
      const wobble = Math.sin(2 * Math.PI * 0.28 * t + n * 1.3) * 0.0025;
      const pan = n / (chord.length - 1); // 0..1
      const s =
        (Math.sin(2 * Math.PI * f * (1 + wobble) * t) * 0.72 +
          Math.sin(2 * Math.PI * f * 2 * t) * 0.14 * Math.exp(-chordLocal * 2.1)) *
        padEnv *
        0.11;
      left += s * (1 - pan * 0.45);
      right += s * (0.55 + pan * 0.45);
    }

    // Subtle crisp low-pulse groove (calm 96 BPM editorial feel)
    const beatPeriod = 0.625;
    const beatLocal = t % beatPeriod;
    const tick =
      Math.sin(2 * Math.PI * 78 * beatLocal) * Math.exp(-beatLocal * 28) * 0.06;
    left += tick;
    right += tick;

    // Subtle warm UI transition chime at each scene cut
    for (let c = 0; c < cueTimesSec.length; c += 1) {
      const dt = t - cueTimesSec[c];
      if (dt >= 0 && dt < 0.28) {
        const chime =
          (Math.sin(2 * Math.PI * 523.25 * dt) * 0.6 +
            Math.sin(2 * Math.PI * 783.99 * dt) * 0.4) *
          Math.exp(-dt * 18) *
          0.11;
        left += chime * 0.9;
        right += chime;
      }
    }

    const sampleL = Math.max(-0.92, Math.min(0.92, left * masterEnv));
    const sampleR = Math.max(-0.92, Math.min(0.92, right * masterEnv));
    const offset = 44 + i * 4;
    buf.writeInt16LE(Math.round(sampleL * 32767), offset);
    buf.writeInt16LE(Math.round(sampleR * 32767), offset + 2);
  }

  fs.writeFileSync(outPath, buf);
}

/**
 * Renders a genuine 60fps smooth-scrolling mobile scene inside a rounded phone cutout bezel.
 */
async function encodeSmoothScrollScene({
  bgBuf,
  headerFooterSvg,
  screenTallPath,
  phoneX,
  phoneY,
  screenW,
  screenH,
  bezel,
  durationSec,
  outMp4,
  tmpDir,
  tag,
}) {
  const W = 1080;
  const H = 1920;
  const outerR = Math.round((screenW + bezel * 2) * 0.095);
  const innerR = Math.max(12, outerR - bezel);

  // Build static RGBA overlay with a transparent rounded window where the live site scrolls
  const bezelSvg = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${phoneX - bezel}" y="${phoneY - bezel}" width="${screenW + bezel * 2}" height="${screenH + bezel * 2}" rx="${outerR}" ry="${outerR}" fill="#171614" stroke="#4D4842" stroke-width="2"/>
    </svg>`
  );
  const cutoutMask = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${phoneX}" y="${phoneY}" width="${screenW}" height="${screenH}" rx="${innerR}" ry="${innerR}" fill="#FFFFFF"/>
    </svg>`
  );

  const overlayPath = path.join(tmpDir, `${tag}-overlay.png`);
  await sharp(bgBuf)
    .composite([
      { input: bezelSvg, left: 0, top: 0 },
      { input: headerFooterSvg, left: 0, top: 0 },
      { input: cutoutMask, blend: "dest-out" },
    ])
    .png()
    .toFile(overlayPath);

  // Resize tall screenshot to exact screenW width
  const stripMeta = await sharp(screenTallPath).metadata();
  const targetStripH = Math.max(
    screenH + 400,
    Math.round(((stripMeta.height || 2400) / (stripMeta.width || 780)) * screenW)
  );
  const stripPath = path.join(tmpDir, `${tag}-strip.png`);
  await sharp(screenTallPath)
    .resize(screenW, targetStripH, { fit: "fill" })
    .png()
    .toFile(stripPath);

  const scrollDist = Math.max(0, Math.min(targetStripH - screenH, 920));
  const moveDur = Math.max(0.5, durationSec - 0.8);

  // Real 60fps cosine ease-in-out scroll behind the crisp rounded bezel cutout
  const filter = [
    `color=c=#14110F:s=${W}x${H}:r=60:d=${durationSec.toFixed(2)}[base]`,
    `[base][0:v]overlay=x=${phoneX}:y='${phoneY}-${scrollDist}*(0.5-0.5*cos(PI*clip((t-0.35)/${moveDur.toFixed(2)},0,1)))':eval=frame[scr]`,
    `[scr][1:v]overlay=0:0:shortest=1[vout]`,
  ].join(";");

  const res = spawnSync(
    ffmpegPath,
    [
      "-y",
      "-loop",
      "1",
      "-t",
      durationSec.toFixed(2),
      "-framerate",
      "60",
      "-i",
      stripPath,
      "-loop",
      "1",
      "-t",
      durationSec.toFixed(2),
      "-framerate",
      "60",
      "-i",
      overlayPath,
      "-filter_complex",
      filter,
      "-map",
      "[vout]",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      "-pix_fmt",
      "yuv420p",
      "-r",
      "60",
      "-an",
      outMp4,
    ],
    { stdio: "pipe", encoding: "utf8" }
  );
  if (res.status !== 0) {
    throw new Error(`ffmpeg scroll scene failed (${res.status}): ${res.stderr.slice(-800)}`);
  }
}

function encodeStaticScene(imgPath, durationSec, outMp4) {
  const res = spawnSync(
    ffmpegPath,
    [
      "-y",
      "-loop",
      "1",
      "-t",
      durationSec.toFixed(2),
      "-framerate",
      "60",
      "-i",
      imgPath,
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      "-pix_fmt",
      "yuv420p",
      "-r",
      "60",
      "-an",
      outMp4,
    ],
    { stdio: "pipe", encoding: "utf8" }
  );
  if (res.status !== 0) {
    throw new Error(`ffmpeg static scene failed (${res.status}): ${res.stderr.slice(-800)}`);
  }
}

function buildReelWithAudio(clipPaths, durations, outPath, tmpDir, tag, fadeSec = 0.35) {
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    throw new Error(`ffmpeg-static binary missing at: ${ffmpegPath}`);
  }
  const cueTimes = [];
  let cumulative = durations[0];
  for (let i = 1; i < clipPaths.length; i += 1) {
    cueTimes.push(cumulative - fadeSec);
    cumulative = cumulative - fadeSec + durations[i];
  }
  const wavPath = path.join(tmpDir, `${tag}-audio.wav`);
  generateAmbientWav(wavPath, cumulative + 0.25, cueTimes);

  const args = ["-y"];
  clipPaths.forEach((p) => args.push("-i", p));
  args.push("-i", wavPath);

  const parts = [];
  let prev = "[0:v]";
  let acc = durations[0];
  for (let i = 1; i < clipPaths.length; i += 1) {
    const offset = (acc - fadeSec).toFixed(2);
    const outLabel = i === clipPaths.length - 1 ? "[vout]" : `[v${i}]`;
    parts.push(
      `${prev}[${i}:v]xfade=transition=fade:duration=${fadeSec.toFixed(2)}:offset=${offset}${outLabel}`
    );
    prev = outLabel;
    acc = acc - fadeSec + durations[i];
  }

  const audioIdx = clipPaths.length;
  args.push(
    "-filter_complex",
    parts.join(";"),
    "-map",
    "[vout]",
    "-map",
    `${audioIdx}:a`,
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    "21",
    "-pix_fmt",
    "yuv420p",
    "-r",
    "60",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-ar",
    "48000",
    "-ac",
    "2",
    "-shortest",
    "-movflags",
    "+faststart",
    outPath
  );

  const res = spawnSync(ffmpegPath, args, { stdio: "pipe", encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`ffmpeg mux failed (${res.status}): ${res.stderr.slice(-900)}`);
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
          <stop offset="0%" stop-color="#2B2520"/>
          <stop offset="100%" stop-color="#14110F"/>
        </linearGradient>
        <radialGradient id="fbGlow" cx="76%" cy="50%" r="45%">
          <stop offset="0%" stop-color="#E09158" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#14110F" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#fbBg)"/>
      <rect width="${W}" height="${H}" fill="url(#fbGlow)"/>
      <rect x="20" y="20" width="${W - 40}" height="${H - 40}" rx="20" fill="none" stroke="#3B332C" stroke-width="1.5"/>

      <rect x="180" y="136" width="46" height="4" rx="2" fill="#E09158"/>
      <text x="180" y="170" font-family="${FONT}" font-size="15" font-weight="800" letter-spacing="2.8" fill="#C8BEB3">EMEKA OKOLI STUDIO  ·  PLUMBING · ROOFING · HVAC</text>
      <text x="180" y="246" font-family="${FONT}" font-size="56" font-weight="800" fill="#FAF9F6">Mobile-First Websites</text>
      <text x="180" y="312" font-family="${FONT}" font-size="56" font-weight="800" fill="#E09158">Built to Ring Your Phone.</text>
      <text x="180" y="370" font-family="${FONT}" font-size="23" font-weight="500" fill="#DFD7CE">Live mockup first. $450 flat setup + $49/mo hosting.</text>

      <rect x="180" y="410" width="390" height="60" rx="30" fill="#FAF9F6"/>
      <text x="375" y="449" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="800" fill="#2B2520">emeka-studio.vercel.app</text>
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

async function generateFacebookFlagshipCard(screens) {
  // Single safe 1200x1200 card with >=10% margins so Facebook NEVER crops edges or headlines.
  fs.mkdirSync(FB_DIR, { recursive: true });
  const W = 1200;
  const H = 1200;
  const pLeft = await roundedPhoneBuffer(screens.plumbing, 244, 528, 7);
  const pMid = await roundedPhoneBuffer(screens.hvac, 286, 618, 8);
  const pRight = await roundedPhoneBuffer(screens.roofing, 244, 528, 7);

  const overlay = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect x="110" y="106" width="52" height="4" rx="2" fill="#E09158"/>
      <text x="110" y="142" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#C8BEB3">PLUMBING  ·  HVAC  ·  ROOFING</text>
      <text x="110" y="216" font-family="${FONT}" font-size="56" font-weight="800" fill="#FAF9F6">3 Live Trade Website Demos</text>
      <text x="110" y="268" font-family="${FONT}" font-size="26" fill="#DFD7CE">Built for thumbs, fast load times, and 1-tap calls.</text>

      <!-- Clean bottom trade tags strictly inside safe zone -->
      <text x="272" y="996" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" fill="#DFD7CE">Red River Plumbing</text>
      <text x="600" y="996" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" fill="#E09158">Summit Air &amp; Heating</text>
      <text x="928" y="996" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" fill="#DFD7CE">Front Range Roofing</text>

      <line x1="110" y1="1038" x2="1090" y2="1038" stroke="#3B332C" stroke-width="1.5"/>
      <text x="110" y="1088" font-family="${FONT}" font-size="22" font-weight="700" fill="#FAF9F6">Live mockup first. $450 flat + $49/mo hosting.</text>
      <text x="1090" y="1088" text-anchor="end" font-family="${FONT}" font-size="20" font-weight="700" fill="#E09158">emeka-studio.vercel.app</text>
    </svg>`
  );

  const outPath = path.join(FB_DIR, "fb-flagship-portfolio-1200x1200.png");
  await sharp(obsidianBg(W, H))
    .composite([
      { input: pLeft, left: 112, top: 360 },
      { input: pRight, left: 786, top: 360 },
      { input: pMid, left: 423, top: 312 },
      { input: overlay, left: 0, top: 0 },
    ])
    .png({ compressionLevel: 8 })
    .toFile(outPath);
  return outPath;
}

async function generateReelCover1(screens, outPath) {
  // Strictly centered inside IG's 3:4 grid crop box (y=240..1680)!
  const W = 1080;
  const H = 1920;
  const pBefore = await roundedPhoneBuffer(screens.beforeAnon, 356, 770, 9);
  const pAfter = await roundedPhoneBuffer(screens.hvac, 356, 770, 9);

  const ov = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect x="76" y="316" width="54" height="5" rx="2.5" fill="#E09158"/>
      <text x="76" y="358" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="3" fill="#C8BEB3">MOBILE SITE TEARDOWN</text>
      <text x="76" y="438" font-family="${FONT}" font-size="60" font-weight="800" fill="#FAF9F6">Why Local Trade Sites</text>
      <text x="76" y="508" font-family="${FONT}" font-size="60" font-weight="800" fill="#E09158">Lose Calls on Mobile.</text>

      <rect x="132" y="566" width="268" height="46" rx="23" fill="#3B1E1B" stroke="#C93B2B" stroke-width="1.5"/>
      <text x="266" y="597" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" fill="#FDECEB">BEFORE</text>

      <rect x="680" y="566" width="268" height="46" rx="23" fill="#143D2C" stroke="#2D7D5B" stroke-width="1.5"/>
      <text x="814" y="597" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" fill="#A9F0CF">AFTER</text>

      <circle cx="540" cy="1032" r="38" fill="#E09158"/>
      <path d="M525 1032 L553 1032 M544 1020 L556 1032 L544 1044" fill="none" stroke="#181715" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>

      <text x="540" y="1518" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" fill="#FAF9F6">Same trade. Instant 1-tap calls.</text>
      <text x="540" y="1576" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="700" letter-spacing="2" fill="#C8BEB3">EMEKA OKOLI STUDIO  ·  ${HANDLE}</text>
    </svg>`
  );

  await sharp(obsidianBg(W, H))
    .composite([
      { input: pBefore, left: 56, top: 626 },
      { input: pAfter, left: 604, top: 626 },
      { input: ov, left: 0, top: 0 },
    ])
    .png({ compressionLevel: 8 })
    .toFile(outPath);
}

async function generateReelCover2(screens, outPath) {
  // Strictly centered inside IG's 3:4 grid crop box (y=240..1680)!
  const W = 1080;
  const H = 1920;
  const pLeft = await roundedPhoneBuffer(screens.plumbing, 260, 562, 8);
  const pMid = await roundedPhoneBuffer(screens.hvac, 304, 658, 9);
  const pRight = await roundedPhoneBuffer(screens.roofing, 260, 562, 8);

  const ov = Buffer.from(
    `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect x="76" y="316" width="54" height="5" rx="2.5" fill="#B86B35"/>
      <text x="76" y="358" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="3" fill="#6E665C">THE 3-SECOND PHONE TEST</text>
      <text x="76" y="438" font-family="${FONT}" font-size="60" font-weight="800" fill="#181715">3 Checks Every Trade</text>
      <text x="76" y="508" font-family="${FONT}" font-size="60" font-weight="800" fill="#B86B35">Site Needs on Mobile.</text>

      <text x="540" y="1518" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" fill="#181715">1-Tap Call  ·  Reviews Up Front  ·  No Popups</text>
      <text x="540" y="1576" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="700" letter-spacing="2" fill="#6E665C">EMEKA OKOLI STUDIO  ·  ${HANDLE}</text>
    </svg>`
  );

  await sharp(alabasterBg(W, H))
    .composite([
      { input: pLeft, left: 62, top: 694 },
      { input: pRight, left: 700, top: 694 },
      { input: pMid, left: 356, top: 622 },
      { input: ov, left: 0, top: 0 },
    ])
    .png({ compressionLevel: 8 })
    .toFile(outPath);
}

async function generateReel1(screens, tmpDir, outPath) {
  const W = 1080;
  const H = 1920;
  const clips = [];
  const durs = [2.8, 3.8, 5.2, 3.4, 3.4];

  // Scene 1: Obsidian Hook
  const s1Png = path.join(tmpDir, "r1-s1.png");
  const s1Mp4 = path.join(tmpDir, "r1-s1.mp4");
  await sharp(obsidianBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="86" y="456" width="62" height="6" rx="3" fill="#E09158"/>
            <text x="86" y="512" font-family="${FONT}" font-size="24" font-weight="800" letter-spacing="3.5" fill="#C8BEB3">MOBILE AUDIT  ·  01 / 04</text>
            <text x="86" y="666" font-family="${FONT}" font-size="88" font-weight="800" fill="#FAF9F6">Why this</text>
            <text x="86" y="768" font-family="${FONT}" font-size="88" font-weight="800" fill="#E09158">HVAC site</text>
            <text x="86" y="870" font-family="${FONT}" font-size="88" font-weight="800" fill="#FAF9F6">loses calls</text>
            <text x="86" y="972" font-family="${FONT}" font-size="88" font-weight="800" fill="#FAF9F6">on Google</text>
            <text x="86" y="1074" font-family="${FONT}" font-size="88" font-weight="800" fill="#FAF9F6">Maps.</text>
            <rect x="86" y="1164" width="520" height="84" rx="42" fill="#FAF9F6"/>
            <text x="346" y="1216" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="800" fill="#2B2520">Watch the 15-sec fix</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s1Png);
  encodeStaticScene(s1Png, durs[0], s1Mp4);
  clips.push(s1Mp4);

  // Scene 2: Anonymized BEFORE frame
  const s2Png = path.join(tmpDir, "r1-s2.png");
  const s2Mp4 = path.join(tmpDir, "r1-s2.mp4");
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
            <text x="540" y="392" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="#C93B2B">and no clear call bar.</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
      { input: pBeforeLarge, left: 261, top: 432 },
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="110" y="1584" width="860" height="114" rx="24" fill="#2B2520"/>
            <text x="540" y="1654" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#FAF9F6">Callers hit Back and dial the next guy.</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s2Png);
  encodeStaticScene(s2Png, durs[1], s2Mp4);
  clips.push(s2Mp4);

  // Scene 3: GENUINE 60FPS SMOOTH MOBILE SCROLL of AFTER HVAC site!
  const s3Mp4 = path.join(tmpDir, "r1-s3.mp4");
  await encodeSmoothScrollScene({
    bgBuf: obsidianBg(W, H),
    headerFooterSvg: Buffer.from(
      `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
        <rect x="300" y="190" width="480" height="54" rx="27" fill="#143D2C" stroke="#2D7D5B" stroke-width="2"/>
        <circle cx="342" cy="217" r="8" fill="#6CE0A9"/>
        <text x="556" y="226" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="1.4" fill="#A9F0CF">AFTER  ·  LIVE SCROLL</text>
        <text x="540" y="330" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="#FAF9F6">Thumb-zone Call CTA</text>
        <text x="540" y="392" text-anchor="middle" font-family="${FONT}" font-size="52" font-weight="800" fill="#E09158">smooth on every phone.</text>
        <text x="540" y="1624" text-anchor="middle" font-family="${FONT}" font-size="29" font-weight="700" fill="#FAF9F6">1-Tap Call  ·  Reviews Up Front  ·  Fast Form</text>
      </svg>`
    ),
    screenTallPath: screens.hvacTall,
    phoneX: 300,
    phoneY: 454,
    screenW: 480,
    screenH: 1038,
    bezel: 14,
    durationSec: durs[2],
    outMp4: s3Mp4,
    tmpDir,
    tag: "r1-s3",
  });
  clips.push(s3Mp4);

  // Scene 4: Side-by-Side Reveal
  const s4Png = path.join(tmpDir, "r1-s4.png");
  const s4Mp4 = path.join(tmpDir, "r1-s4.mp4");
  const pB = await roundedPhoneBuffer(screens.beforeAnon, 404, 874, 9);
  const pA = await roundedPhoneBuffer(screens.hvac, 404, 874, 9);
  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="274" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="3" fill="#6E665C">SIDE-BY-SIDE  ·  MOBILE</text>
            <text x="540" y="366" text-anchor="middle" font-family="${FONT}" font-size="60" font-weight="800" fill="#181715">Same trade.</text>
            <text x="540" y="438" text-anchor="middle" font-family="${FONT}" font-size="60" font-weight="800" fill="#177A52">Instant 1-tap calls.</text>

            <rect x="128" y="498" width="268" height="46" rx="23" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.5"/>
            <text x="262" y="529" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="800" fill="#9E2A1E">BEFORE</text>

            <rect x="684" y="498" width="268" height="46" rx="23" fill="#E6F4EE" stroke="#A7D7C2" stroke-width="1.5"/>
            <text x="818" y="529" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="800" fill="#115C3E">AFTER</text>

            <circle cx="540" cy="1006" r="40" fill="#2B2520"/>
            <path d="M525 1006 L553 1006 M544 994 L556 1006 L544 1018" fill="none" stroke="#FAF9F6" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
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
            <text x="540" y="1590" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" fill="#181715">Send this to a buddy who needs a mobile check.</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s4Png);
  encodeStaticScene(s4Png, durs[3], s4Mp4);
  clips.push(s4Mp4);

  // Scene 5: CTA Card
  const s5Png = path.join(tmpDir, "r1-s5.png");
  const s5Mp4 = path.join(tmpDir, "r1-s5.mp4");
  await sharp(obsidianBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="540" text-anchor="middle" font-family="${FONT}" font-size="25" font-weight="800" letter-spacing="3.2" fill="#C8BEB3">LIVE MOCKUP FIRST</text>
            <text x="540" y="684" text-anchor="middle" font-family="${FONT}" font-size="76" font-weight="800" fill="#FAF9F6">Want to see</text>
            <text x="540" y="778" text-anchor="middle" font-family="${FONT}" font-size="76" font-weight="800" fill="#FAF9F6">YOUR site fixed?</text>

            <rect x="120" y="886" width="840" height="214" rx="34" fill="#E09158"/>
            <text x="540" y="974" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#2B2520">COMMENT</text>
            <text x="540" y="1058" text-anchor="middle" font-family="${FONT}" font-size="82" font-weight="800" letter-spacing="4" fill="#181715">&quot;PREVIEW&quot;</text>

            <text x="540" y="1210" text-anchor="middle" font-family="${FONT}" font-size="31" font-weight="700" fill="#FAF9F6">Inspect it before paying anything.</text>
            <text x="540" y="1266" text-anchor="middle" font-family="${FONT}" font-size="26" fill="#DFD7CE">$450 flat setup + $49/mo hosting · 48 hrs</text>
            <text x="540" y="1580" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" letter-spacing="2" fill="#C8BEB3">EMEKA OKOLI STUDIO  ·  ${HANDLE}</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s5Png);
  encodeStaticScene(s5Png, durs[4], s5Mp4);
  clips.push(s5Mp4);

  const dur = buildReelWithAudio(clips, durs, outPath, tmpDir, "reel1", 0.35);
  return { durationSec: dur };
}

async function generateReel2(screens, tmpDir, outPath) {
  const W = 1080;
  const H = 1920;
  const clips = [];
  const durs = [2.6, 3.8, 3.8, 3.8, 3.2];

  // Scene 1: Hook
  const s1Png = path.join(tmpDir, "r2-s1.png");
  const s1Mp4 = path.join(tmpDir, "r2-s1.mp4");
  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="86" y="450" width="62" height="6" rx="3" fill="#B86B35"/>
            <text x="86" y="506" font-family="${FONT}" font-size="24" font-weight="800" letter-spacing="3.5" fill="#6E665C">CONTRACTOR CHECKLIST</text>
            <text x="86" y="654" font-family="${FONT}" font-size="82" font-weight="800" fill="#181715">The 3-Second</text>
            <text x="86" y="752" font-family="${FONT}" font-size="82" font-weight="800" fill="#B86B35">Google Maps</text>
            <text x="86" y="850" font-family="${FONT}" font-size="82" font-weight="800" fill="#181715">Test.</text>
            <text x="86" y="958" font-family="${FONT}" font-size="38" font-weight="700" fill="#5A534B">Most local trade sites miss</text>
            <text x="86" y="1010" font-family="${FONT}" font-size="38" font-weight="700" fill="#5A534B">at least 2 out of 3.</text>
            <rect x="86" y="1126" width="500" height="84" rx="42" fill="#2B2520"/>
            <text x="336" y="1178" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="800" fill="#FAF9F6">Check your site now</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s1Png);
  encodeStaticScene(s1Png, durs[0], s1Mp4);
  clips.push(s1Mp4);

  // Scenes 2-4: Genuine 60fps smooth scroll through Plumbing, Roofing, HVAC!
  const checks = [
    {
      tag: "r2-s2",
      tall: screens.plumbingTall,
      num: "CHECK 01 / 03",
      line1: "1-tap call button",
      line2: "without scrolling?",
      dark: true,
      accent: "#6CE0A9",
      note: "Emergency callers will not hunt for your number.",
    },
    {
      tag: "r2-s3",
      tall: screens.roofingTall,
      num: "CHECK 02 / 03",
      line1: "Reviews & license",
      line2: "visible right away?",
      dark: false,
      accent: "#B86B35",
      note: "Proof above the fold stops storm-lead bounce.",
    },
    {
      tag: "r2-s4",
      tall: screens.hvacTall,
      num: "CHECK 03 / 03",
      line1: "Zero popups blocking",
      line2: "your booking button?",
      dark: true,
      accent: "#E09158",
      note: "Discount popups kill urgent AC repair calls.",
    },
  ];

  for (let i = 0; i < checks.length; i += 1) {
    const c = checks[i];
    const mp4 = path.join(tmpDir, `${c.tag}.mp4`);
    await encodeSmoothScrollScene({
      bgBuf: c.dark ? obsidianBg(W, H) : alabasterBg(W, H),
      headerFooterSvg: Buffer.from(
        `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
          <text x="540" y="220" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" letter-spacing="3.5" fill="${c.accent}">${xmlEscape(c.num)}</text>
          <text x="540" y="318" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${c.dark ? "#FAF9F6" : "#181715"}">${xmlEscape(c.line1)}</text>
          <text x="540" y="384" text-anchor="middle" font-family="${FONT}" font-size="56" font-weight="800" fill="${c.accent}">${xmlEscape(c.line2)}</text>
          <text x="540" y="1622" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="700" fill="${c.dark ? "#DFD7CE" : "#181715"}">${xmlEscape(c.note)}</text>
        </svg>`
      ),
      screenTallPath: c.tall,
      phoneX: 300,
      phoneY: 454,
      screenW: 480,
      screenH: 1038,
      bezel: 14,
      durationSec: durs[i + 1],
      outMp4: mp4,
      tmpDir,
      tag: c.tag,
    });
    clips.push(mp4);
  }

  // Scene 5: CTA Card
  const s5Png = path.join(tmpDir, "r2-s5.png");
  const s5Mp4 = path.join(tmpDir, "r2-s5.mp4");
  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="540" text-anchor="middle" font-family="${FONT}" font-size="25" font-weight="800" letter-spacing="3.2" fill="#6E665C">LIVE MOCKUP FIRST</text>
            <text x="540" y="684" text-anchor="middle" font-family="${FONT}" font-size="74" font-weight="800" fill="#181715">Pass all 3 tests</text>
            <text x="540" y="778" text-anchor="middle" font-family="${FONT}" font-size="74" font-weight="800" fill="#177A52">in 48 hours.</text>

            <rect x="120" y="886" width="840" height="214" rx="34" fill="#2B2520"/>
            <text x="540" y="974" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="700" fill="#DFD7CE">COMMENT</text>
            <text x="540" y="1058" text-anchor="middle" font-family="${FONT}" font-size="82" font-weight="800" letter-spacing="4" fill="#E09158">&quot;PREVIEW&quot;</text>

            <text x="540" y="1210" text-anchor="middle" font-family="${FONT}" font-size="31" font-weight="700" fill="#181715">I will send a working mockup first.</text>
            <text x="540" y="1266" text-anchor="middle" font-family="${FONT}" font-size="26" fill="#5A534B">$450 flat + $49/mo hosting · All over email</text>
            <text x="540" y="1580" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" letter-spacing="2" fill="#6E665C">EMEKA OKOLI STUDIO  ·  ${HANDLE}</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png()
    .toFile(s5Png);
  encodeStaticScene(s5Png, durs[4], s5Mp4);
  clips.push(s5Mp4);

  const dur = buildReelWithAudio(clips, durs, outPath, tmpDir, "reel2", 0.35);
  return { durationSec: dur };
}

async function generateCarousel(screens, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const W = 1080;
  const H = 1350;

  await sharp(obsidianBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="76" y="236" width="52" height="4" rx="2" fill="#E09158"/>
            <text x="76" y="280" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#C8BEB3">CONTRACTOR MOBILE GUIDE</text>
            <text x="76" y="422" font-family="${FONT}" font-size="68" font-weight="800" fill="#FAF9F6">3 Mobile</text>
            <text x="76" y="506" font-family="${FONT}" font-size="68" font-weight="800" fill="#E09158">Mistakes</text>
            <text x="76" y="590" font-family="${FONT}" font-size="68" font-weight="800" fill="#FAF9F6">Costing You</text>
            <text x="76" y="674" font-family="${FONT}" font-size="68" font-weight="800" fill="#FAF9F6">Urgent Calls.</text>
            <text x="76" y="766" font-family="${FONT}" font-size="28" fill="#DFD7CE">Plumbing · Roofing · HVAC</text>
            <rect x="76" y="844" width="430" height="72" rx="36" fill="#FAF9F6"/>
            <text x="291" y="889" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" fill="#2B2520">See the Before &amp; After</text>
            <line x1="76" y1="1244" x2="1004" y2="1244" stroke="#3B332C" stroke-width="1.2"/>
            <text x="76" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#FAF9F6">EMEKA OKOLI STUDIO</text>
            <text x="1004" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" fill="#C8BEB3">${HANDLE}</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, "slide-1-hook.png"));

  const pBefore = await roundedPhoneBuffer(screens.beforeAnon, 356, 770, 9);
  const pAfter = await roundedPhoneBuffer(screens.plumbing, 356, 770, 9);
  await sharp(alabasterBg(W, H))
    .composite([
      { input: pBefore, left: 55, top: 382 },
      { input: pAfter, left: 603, top: 382 },
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <rect x="64" y="158" width="44" height="4" rx="2" fill="#2B2520"/>
            <text x="64" y="188" font-family="${FONT}" font-size="16" font-weight="700" letter-spacing="2.4" fill="#6E665C">SIDE-BY-SIDE  ·  ANONYMIZED</text>
            <text x="64" y="246" font-family="${FONT}" font-size="48" font-weight="800" fill="#181715">Cluttered vs.</text>
            <text x="64" y="302" font-family="${FONT}" font-size="48" font-weight="800" fill="#144F54">Built for Fast Calls.</text>

            <rect x="128" y="338" width="276" height="40" rx="20" fill="#FDECEB" stroke="#EABCB8" stroke-width="1.2"/>
            <text x="266" y="364" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#9E2A1E">BEFORE  ·  Hard to Scan</text>

            <rect x="676" y="338" width="276" height="40" rx="20" fill="#E3F2F3" stroke="#9AC8CC" stroke-width="1.2"/>
            <text x="814" y="364" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#144F54">AFTER  ·  1-Tap Call Bar</text>

            <circle cx="540" cy="790" r="34" fill="#2B2520"/>
            <path d="M527 790 L551 790 M543 780 L553 790 L543 800" fill="none" stroke="#FAF9F6" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

            <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#DFD9CE" stroke-width="1.2"/>
            <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#2B2520">EMEKA OKOLI STUDIO</text>
            <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" font-weight="700" fill="#6E665C">${HANDLE}</text>
          </svg>`
        ),
        left: 0,
        top: 0,
      },
    ])
    .png({ compressionLevel: 8 })
    .toFile(path.join(outDir, "slide-2-before-after.png"));

  await sharp(alabasterBg(W, H))
    .composite([
      {
        input: Buffer.from(
          `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
            <text x="540" y="254" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="2.8" fill="#B86B35">LIVE MOCKUP FIRST</text>
            <text x="540" y="346" text-anchor="middle" font-family="${FONT}" font-size="58" font-weight="800" fill="#181715">See your new site</text>
            <text x="540" y="416" text-anchor="middle" font-family="${FONT}" font-size="58" font-weight="800" fill="#177A52">before paying $1.</text>

            <rect x="96" y="490" width="888" height="292" rx="30" fill="#FFFFFF" stroke="#E4DFD5" stroke-width="1.5"/>
            <text x="148" y="570" font-family="${FONT}" font-size="27" font-weight="700" fill="#181715">1.  1-tap click-to-call bar in the thumb zone</text>
            <text x="148" y="632" font-family="${FONT}" font-size="27" font-weight="700" fill="#181715">2.  No popup spam blocking your quote form</text>
            <text x="148" y="694" font-family="${FONT}" font-size="27" font-weight="700" fill="#181715">3.  $450 flat setup + $49/mo · Own your domain</text>
            <text x="148" y="746" font-family="${FONT}" font-size="23" font-weight="600" fill="#6E665C">Live in 48 hours · Handled over email</text>

            <rect x="96" y="846" width="888" height="196" rx="28" fill="#2B2520"/>
            <text x="540" y="924" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="700" fill="#DFD7CE">COMMENT</text>
            <text x="540" y="1002" text-anchor="middle" font-family="${FONT}" font-size="68" font-weight="800" letter-spacing="4" fill="#E09158">&quot;PREVIEW&quot;</text>

            <text x="540" y="1126" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="600" fill="#5A534B">Or visit emeka-studio.vercel.app</text>

            <line x1="64" y1="1244" x2="1016" y2="1244" stroke="#DFD9CE" stroke-width="1.2"/>
            <text x="64" y="1288" font-family="${FONT}" font-size="19" font-weight="700" fill="#2B2520">EMEKA OKOLI STUDIO</text>
            <text x="1016" y="1288" text-anchor="end" font-family="${FONT}" font-size="18" fill="#6E665C">${HANDLE}</text>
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
  const md = `# Week ${weekLabel} IG + FB Cross-Posting Schedule (40 / 40 / 20 Mix)

All assets are strictly anonymized, built with the faceless **EO STUDIO** identity, audio-backed at **60fps**, and cross-posted to **\`${HANDLE}\`** (Instagram) and **\`Emeka Okoli Studio\`** (Facebook Page).

---

## Tuesday: Reel #1 (\`${r1Dur.toFixed(1)}s\` 60fps H.264 + Stereo AAC Audio)
* **File:** \`reel-1-roast-makeover.mp4\`
* **Custom IG Cover:** \`reel-1-cover.png\`
* **Schedule Time:** **\`1:00 PM UK\`** *(\`8:00 AM\` US Eastern)*
* **ManyChat Trigger:** Comment **\`PREVIEW\`**
* **Caption:**
\`\`\`
Opened about 60 plumber, roofer, and HVAC sites on my phone this week.

Same issue showed up on way too many of them. Someone's AC dies, they tap your listing on Google Maps, and the headline overlaps the logo or there is no easy button to call.

They usually just hit back and call the next guy.

Send this to a buddy in the trades who has not checked their site on a phone in a while. If you want me to look at yours and send a quick mockup, comment "PREVIEW" or visit emeka-studio.vercel.app.

#hvac #plumbing #roofing #homeservices #smallbusiness
\`\`\`

---

## Thursday: Carousel (3 Slides, \`4:5\` \`1080x1350\`)
* **Files:** \`carousel-before-after/slide-1-hook.png\`, \`slide-2-before-after.png\`, \`slide-3-cta.png\`
* **Schedule Time:** **\`1:00 PM UK\`**
* **ManyChat Trigger:** Comment **\`PREVIEW\`**
* **Caption:**
\`\`\`
Most guys running a busy crew have not opened their own website on their phone in a year or two.

Totally understandable. You are actually doing the work.

Here are the 3 small mobile glitches I keep seeing on local trade sites, plus a side-by-side of what a cleaner phone layout looks like. Swipe through when you have a minute.

If you want me to mock up yours before you spend anything ($450 flat setup + $49/mo hosting once live), comment "PREVIEW" or visit emeka-studio.vercel.app.

#plumber #roofer #hvactech #trades #smallbusinessowner
\`\`\`

---

## Saturday: Reel #2 (\`${r2Dur.toFixed(1)}s\` 60fps H.264 + Stereo AAC Audio)
* **File:** \`reel-2-3-second-rule.mp4\`
* **Custom IG Cover:** \`reel-2-cover.png\`
* **Schedule Time:** **\`3:00 PM UK\`** *(\`10:00 AM\` US Eastern)*
* **ManyChat Trigger:** Comment **\`PREVIEW\`**
* **Caption:**
\`\`\`
Try this on your phone real quick (takes 3 seconds).

1. Can you tap to call without scrolling?
2. Are your reviews and license visible right away?
3. Does a coupon popup block the screen the second it loads?

If even one trips people up, emergency callers usually bounce to the next name on Google Maps.

Send this to a contractor friend or comment "PREVIEW" if you want a quick mockup of how I would lay yours out.

#contractortips #hvaclife #plumbinglife #roofingcontractor #localbusiness
\`\`\`
`;
  fs.writeFileSync(path.join(weekDir, "SCHEDULE.md"), md, "utf8");
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const rawWeek = String(args.week || "01").replace(/^week-/i, "");
  const weekNum = rawWeek.padStart(2, "0");
  const weekDir = path.join(ROOT, "ops", "marketing", "weekly", `week-${weekNum}`);
  const carouselDir = path.join(weekDir, "carousel-before-after");
  fs.mkdirSync(carouselDir, { recursive: true });

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-weekly-"));
  const screens = {
    beforeAnon: path.join(tmpDir, "before-anon.png"),
    plumbing: path.join(tmpDir, "plumbing.png"),
    plumbingTall: path.join(tmpDir, "plumbing-tall.png"),
    roofing: path.join(tmpDir, "roofing.png"),
    roofingTall: path.join(tmpDir, "roofing-tall.png"),
    hvac: path.join(tmpDir, "hvac.png"),
    hvacTall: path.join(tmpDir, "hvac-tall.png"),
  };

  try {
    console.log(`\n=== Generating Week ${weekNum} Content Factory + FB Pack ===`);
    console.log("1. Anonymizing legacy BEFORE screenshot...");
    await createAnonymizedBefore(BEFORE_SRC, screens.beforeAnon);

    console.log("2. Capturing 3 live Vercel demos (banner hidden + tall scroll strips)...");
    await withChrome(async (port) => {
      for (const [k, url] of Object.entries(DEMO_URLS)) {
        console.log(`   - ${k}: ${url}`);
        await captureDemoAndTall(port, url, screens[k], screens[`${k}Tall`]);
      }
    });

    console.log("3. Rendering upgraded Facebook Cover (1640x624) & Flagship Card (1200x1200)...");
    const fbCoverPath = await generateFacebookCover(screens);
    const fbFlagshipPath = await generateFacebookFlagshipCard(screens);
    console.log(`   Saved: ${fbCoverPath}`);
    console.log(`   Saved: ${fbFlagshipPath}`);

    console.log("4. Rendering Week Carousel (4:5, 3 anonymized slides)...");
    await generateCarousel(screens, carouselDir);

    console.log("5. Rendering custom 3:4-safe Reel cover PNGs...");
    const r1Cover = path.join(weekDir, "reel-1-cover.png");
    const r2Cover = path.join(weekDir, "reel-2-cover.png");
    await generateReelCover1(screens, r1Cover);
    await generateReelCover2(screens, r2Cover);

    console.log("6. Encoding Reel #1 (60fps smooth scroll + stereo AAC audio)...");
    const r1Path = path.join(weekDir, "reel-1-roast-makeover.mp4");
    const r1 = await generateReel1(screens, tmpDir, r1Path);
    console.log(
      `   Saved: ${r1Path} (${(fs.statSync(r1Path).size / 1024 / 1024).toFixed(2)} MB, ${r1.durationSec.toFixed(1)}s)`
    );

    console.log("7. Encoding Reel #2 (60fps smooth scroll + stereo AAC audio)...");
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
