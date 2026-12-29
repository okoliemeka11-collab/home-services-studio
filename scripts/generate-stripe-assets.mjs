import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const outDir = path.join(root, "public", "stripe");
fs.mkdirSync(outDir, { recursive: true });

// 1. Studio Monogram Mark (512x512)
const studioMarkSvg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#2B2520"/>
  <rect x="44" y="44" width="424" height="424" fill="none" stroke="#E09158" stroke-opacity="0.28" stroke-width="2"/>
  <text x="256" y="294" text-anchor="middle" fill="#FAF9F6"
        font-family="Georgia, 'Times New Roman', serif" font-size="210" font-weight="400" letter-spacing="-6">EO</text>
  <rect x="168" y="346" width="176" height="8" fill="#E09158"/>
  <text x="256" y="402" text-anchor="middle" fill="#DFD7CE"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600" letter-spacing="8">STUDIO</text>
</svg>`;

// 2. Website Makeover Setup ($450 flat) Product Card (1200x900)
const setupProductSvg = `
<svg width="1200" height="900" viewBox="0 0 1200 900" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="900" fill="#FAF9F6"/>
  <!-- Outer subtle frame -->
  <rect x="36" y="36" width="1128" height="828" fill="#FAF9F6" stroke="#2B2520" stroke-opacity="0.14" stroke-width="2"/>
  <!-- Top dark editorial header band -->
  <rect x="36" y="36" width="1128" height="196" fill="#2B2520"/>
  <rect x="36" y="226" width="1128" height="6" fill="#E09158"/>

  <!-- Header brand mark & eyebrow -->
  <rect x="96" y="88" width="84" height="84" fill="#1B1714" stroke="#E09158" stroke-opacity="0.6" stroke-width="2"/>
  <text x="138" y="143" text-anchor="middle" fill="#FAF9F6"
        font-family="Georgia, 'Times New Roman', serif" font-size="38" font-weight="400">EO</text>

  <text x="210" y="122" fill="#E09158"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="4">EMEKA OKOLI STUDIO</text>
  <text x="210" y="160" fill="#DFD7CE"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="400">Websites for US Home Services</text>

  <!-- Price badge on header right -->
  <rect x="860" y="92" width="244" height="76" fill="#E09158"/>
  <text x="982" y="141" text-anchor="middle" fill="#1B1714"
        font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="800" letter-spacing="1">$450 FLAT</text>

  <!-- Main Title -->
  <text x="96" y="346" fill="#B86B35"
        font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="3.5">ONE-TIME SETUP FEE</text>
  <text x="96" y="446" fill="#1B1714"
        font-family="Georgia, 'Times New Roman', serif" font-size="82" font-weight="400">Website Makeover</text>
  <text x="96" y="532" fill="#1B1714"
        font-family="Georgia, 'Times New Roman', serif" font-size="82" font-weight="400">Setup</text>

  <!-- Plain subtitle -->
  <text x="96" y="608" fill="#635A51"
        font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="400">Custom redesigned site built from your approved preview,</text>
  <text x="96" y="648" fill="#635A51"
        font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="400">with your domain kept safely in your own account.</text>

  <!-- Divider -->
  <line x1="96" y1="698" x2="1104" y2="698" stroke="#2B2520" stroke-opacity="0.12" stroke-width="2"/>

  <!-- 3 Feature Pills -->
  <rect x="96" y="732" width="320" height="70" fill="#2B2520"/>
  <text x="256" y="776" text-anchor="middle" fill="#FAF9F6"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600">Mobile-First Redesign</text>

  <rect x="440" y="732" width="344" height="70" fill="#F0EBE3" stroke="#2B2520" stroke-opacity="0.18" stroke-width="2"/>
  <text x="612" y="776" text-anchor="middle" fill="#1B1714"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600">Connected To Your Domain</text>

  <rect x="808" y="732" width="296" height="70" fill="#F0EBE3" stroke="#2B2520" stroke-opacity="0.18" stroke-width="2"/>
  <text x="956" y="776" text-anchor="middle" fill="#1B1714"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600">Live In 48 Hours</text>
</svg>`;

// 3. Hosting & Care Plan ($49/month) Product Card (1200x900)
const hostingProductSvg = `
<svg width="1200" height="900" viewBox="0 0 1200 900" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="900" fill="#2B2520"/>
  <!-- Outer subtle copper frame -->
  <rect x="36" y="36" width="1128" height="828" fill="#2B2520" stroke="#E09158" stroke-opacity="0.3" stroke-width="2"/>
  <!-- Top warm bar -->
  <rect x="36" y="36" width="1128" height="8" fill="#E09158"/>

  <!-- Top row brand mark & price badge -->
  <rect x="96" y="96" width="84" height="84" fill="#1B1714" stroke="#E09158" stroke-opacity="0.6" stroke-width="2"/>
  <text x="138" y="151" text-anchor="middle" fill="#FAF9F6"
        font-family="Georgia, 'Times New Roman', serif" font-size="38" font-weight="400">EO</text>

  <text x="210" y="130" fill="#E09158"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" letter-spacing="4">MONTHLY CARE PLAN</text>
  <text x="210" y="168" fill="#C8BEB3"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="400">Emeka Okoli Studio</text>

  <rect x="816" y="100" width="288" height="76" fill="#E09158"/>
  <text x="960" y="149" text-anchor="middle" fill="#1B1714"
        font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="800" letter-spacing="1">$49 / MONTH</text>

  <!-- Subtle divider -->
  <line x1="96" y1="234" x2="1104" y2="234" stroke="#FAF9F6" stroke-opacity="0.14" stroke-width="2"/>

  <!-- Main Title -->
  <text x="96" y="346" fill="#E09158"
        font-family="Arial, Helvetica, sans-serif" font-size="20" font-weight="700" letter-spacing="3.5">ONGOING SUPPORT</text>
  <text x="96" y="454" fill="#FAF9F6"
        font-family="Georgia, 'Times New Roman', serif" font-size="88" font-weight="400">Hosting &amp; Care</text>
  <text x="96" y="544" fill="#FAF9F6"
        font-family="Georgia, 'Times New Roman', serif" font-size="88" font-weight="400">Plan</text>

  <!-- Subtitle -->
  <text x="96" y="618" fill="#DFD7CE"
        font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="400">Fast cloud hosting, SSL security, uptime checks, and small</text>
  <text x="96" y="658" fill="#DFD7CE"
        font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="400">text or photo edits over email. No contract or lock-in.</text>

  <!-- Divider -->
  <line x1="96" y1="704" x2="1104" y2="704" stroke="#FAF9F6" stroke-opacity="0.14" stroke-width="2"/>

  <!-- 3 Feature Pills -->
  <rect x="96" y="736" width="286" height="70" fill="#FAF9F6"/>
  <text x="239" y="780" text-anchor="middle" fill="#1B1714"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600">Fast SSL Hosting</text>

  <rect x="406" y="736" width="388" height="70" fill="#3A322B" stroke="#E09158" stroke-opacity="0.45" stroke-width="2"/>
  <text x="600" y="780" text-anchor="middle" fill="#FAF9F6"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600">Small Text &amp; Photo Edits</text>

  <rect x="818" y="736" width="286" height="70" fill="#3A322B" stroke="#E09158" stroke-opacity="0.45" stroke-width="2"/>
  <text x="961" y="780" text-anchor="middle" fill="#FAF9F6"
        font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="600">Cancel Anytime</text>
</svg>`;

async function main() {
  const targets = [
    { name: "studio-mark.png", svg: studioMarkSvg },
    { name: "product-setup-450.png", svg: setupProductSvg },
    { name: "product-hosting-49.png", svg: hostingProductSvg },
  ];

  for (const t of targets) {
    const outPath = path.join(outDir, t.name);
    await sharp(Buffer.from(t.svg)).png({ quality: 95 }).toFile(outPath);
    const stat = fs.statSync(outPath);
    console.log(`Generated ${outPath} (${(stat.size / 1024).toFixed(1)} KB)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
