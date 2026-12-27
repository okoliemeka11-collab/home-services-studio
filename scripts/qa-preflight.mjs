import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const srcDir = path.join(root, "src");
const publicDir = path.join(root, "public");

function walk(dir, exts) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

const checks = [];
function runCheck(name, fn) {
  const issues = fn();
  checks.push({ name, issues });
}

const allTsx = walk(srcDir, [".tsx"]);
const allCode = walk(srcDir, [".ts", ".tsx", ".css"]);

// Check 1: Variable Google Fonts in layout.tsx must not specify static weight arrays
runCheck("Variable Google Font Safety (layout.tsx)", () => {
  const layoutPath = path.join(srcDir, "app", "layout.tsx");
  const content = fs.readFileSync(layoutPath, "utf8");
  const issues = [];
  const variableFonts = [
    "Cormorant_Garamond",
    "Fraunces",
    "Plus_Jakarta_Sans",
    "Space_Grotesk",
    "Geist_Mono",
  ];
  for (const font of variableFonts) {
    const re = new RegExp(`${font}\\s*\\(\\{[\\s\\S]*?\\}\\)`, "m");
    const match = content.match(re);
    if (match && /\bweight\s*:/.test(match[0])) {
      issues.push(`${font} passes static weight array in src/app/layout.tsx`);
    }
  }
  return issues;
});

// Check 2: Lenis scroll preservation (no overflow-x: hidden on html/body)
runCheck("Lenis Scroll Preservation (overflow-x: clip)", () => {
  const issues = [];
  const cssPath = path.join(srcDir, "app", "globals.css");
  const css = fs.readFileSync(cssPath, "utf8");
  const htmlBodyBlocks = css.match(/html[\s\S]*?\{[\s\S]*?\}/g) || [];
  for (const block of htmlBodyBlocks) {
    if (/overflow-x\s*:\s*hidden/.test(block)) {
      issues.push("globals.css sets overflow-x: hidden on html/body");
    }
  }
  const layout = fs
    .readFileSync(path.join(srcDir, "app", "layout.tsx"), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/.*$/gm, "");
  if (/overflow-x-hidden/.test(layout)) {
    issues.push("layout.tsx uses overflow-x-hidden (use overflow-x-clip)");
  }
  return issues;
});

// Check 3: Proportional em hover geometry on .arrow-button
runCheck("Proportional Hover Geometry (.arrow-button uses em)", () => {
  const issues = [];
  const css = fs.readFileSync(path.join(srcDir, "app", "globals.css"), "utf8");
  const arrowBlocks = css.match(/\.arrow-button[^{]*\{[^}]*\}/g) || [];
  for (const block of arrowBlocks) {
    if (/translate(?:3d|X)?\([^)]*(?:rem|px)/i.test(block)) {
      issues.push(
        `Fixed rem/px transform found in .arrow-button rule: ${block
          .replace(/\s+/g, " ")
          .trim()}`
      );
    }
  }
  return issues;
});

// Check 4: Modal accessibility (Escape handler + scroll lock)
runCheck("Modal Accessibility (Escape + scroll lock)", () => {
  const issues = [];
  for (const file of allTsx) {
    const content = fs.readFileSync(file, "utf8");
    if (content.includes('role="dialog"')) {
      const rel = path.relative(root, file);
      if (!content.includes('"Escape"') && !content.includes("'Escape'")) {
        issues.push(`${rel} has role="dialog" without Escape key dismissal`);
      }
      if (!content.includes("overflow")) {
        issues.push(`${rel} has role="dialog" without scroll lock handling`);
      }
    }
  }
  return issues;
});

// Check 5: Responsive accordion safety (no small fixed max-h)
runCheck("Responsive Accordion Safety (no clipped max-h-40)", () => {
  const issues = [];
  for (const file of allTsx) {
    const content = fs.readFileSync(file, "utf8");
    if (content.includes("aria-expanded")) {
      const rel = path.relative(root, file);
      if (/\bmax-h-(?:20|24|28|32|36|40)\b/.test(content)) {
        issues.push(
          `${rel} uses small fixed max-h-* with aria-expanded (use CSS grid-rows-[1fr])`
        );
      }
    }
  }
  return issues;
});

// Check 6: Static PreviewBanner rule (not inside sticky/fixed demo header)
runCheck("Static PreviewBanner Rule (outside demo headers)", () => {
  const issues = [];
  const demoHeaders = walk(path.join(srcDir, "components", "demos"), [
    "Header.tsx",
  ]);
  for (const file of demoHeaders) {
    const content = fs.readFileSync(file, "utf8");
    if (content.includes("<PreviewBanner")) {
      issues.push(
        `${path.relative(root, file)} renders <PreviewBanner> inside a demo header`
      );
    }
  }
  return issues;
});

// Check 7: Tablet breakpoint continuity in headers
runCheck("Tablet Breakpoint Continuity (no nav dead zones)", () => {
  const issues = [];
  const headers = allTsx.filter((f) => f.endsWith("Header.tsx"));
  for (const file of headers) {
    const content = fs.readFileSync(file, "utf8");
    const menuBtnMatch = content.match(
      /<button[\s\S]{0,400}?(?:Open menu|Open navigation menu)[\s\S]{0,200}?>/
    );
    if (
      content.includes("hidden lg:flex") &&
      menuBtnMatch &&
      /\b(?:sm|md):hidden\b/.test(menuBtnMatch[0])
    ) {
      issues.push(
        `${path.relative(root, file)} hides desktop nav until lg: while hamburger button hides below lg:`
      );
    }
  }
  return issues;
});

// Check 8: Footer clickability safety (no z-0 combined with negative GSAP y)
runCheck("Footer Clickability Safety (positive z-index)", () => {
  const issues = [];
  const footers = allTsx.filter((f) => f.includes("Footer"));
  for (const file of footers) {
    const content = fs.readFileSync(file, "utf8");
    if (content.includes("z-0") && /y\s*:\s*-\d+/.test(content)) {
      issues.push(
        `${path.relative(root, file)} combines z-0 with negative GSAP y offset`
      );
    }
  }
  return issues;
});

// Check 9: Public asset & video integrity
runCheck("Public Asset & Video Integrity (< 6.5 MB MP4)", () => {
  const issues = [];
  const refs = new Set();
  for (const file of allCode) {
    const content = fs.readFileSync(file, "utf8");
    const matches = content.matchAll(
      /(?:src|poster|image|thumb|img)\s*[:=]\s*["'`](\/(?:previews|studio|videos)\/[^"'`]+)["'`]/g
    );
    for (const m of matches) {
      refs.add(m[1]);
    }
  }
  for (const relUrl of refs) {
    const abs = path.join(publicDir, relUrl.replace(/^\//, ""));
    if (!fs.existsSync(abs)) {
      issues.push(`Missing public asset: ${relUrl}`);
      continue;
    }
    const stat = fs.statSync(abs);
    if (stat.size === 0) {
      issues.push(`Empty (0-byte) public asset: ${relUrl}`);
    } else if (relUrl.endsWith(".mp4") && stat.size > 6.5 * 1024 * 1024) {
      issues.push(
        `Video too large (${(stat.size / 1024 / 1024).toFixed(2)} MB > 6.5 MB): ${relUrl}`
      );
    }
  }
  return issues;
});

let failed = 0;
console.log("\n=== QA Preflight Report ===");
for (const c of checks) {
  if (c.issues.length === 0) {
    console.log(`  PASS  ${c.name}`);
  } else {
    failed += 1;
    console.log(`  FAIL  ${c.name}`);
    for (const issue of c.issues) {
      console.log(`        - ${issue}`);
    }
  }
}

if (failed > 0) {
  console.error(`\nPreflight failed (${failed}/${checks.length} checks).\n`);
  process.exit(1);
}
console.log(`\nPreflight passed (${checks.length}/${checks.length} checks).\n`);
