import fs from "node:fs";
import path from "node:path";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: npm run export-client -- <slug>");
  process.exit(1);
}

const root = process.cwd();
const prospectFile = path.join(root, "src", "data", "prospects", `${slug}.ts`);

if (!fs.existsSync(prospectFile)) {
  console.error(`Prospect config not found: ${prospectFile}`);
  process.exit(1);
}

const outDir = path.join(root, "exports", slug);
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const copyPaths = [
  "package.json",
  "next.config.ts",
  "tsconfig.json",
  "postcss.config.mjs",
  ".gitignore",
  "public",
  "ops/stripe-config.json",
  "src/app/globals.css",
  "src/app/layout.tsx",
  "src/types",
  "src/lib",
  "src/components/QuoteForm.tsx",
  "src/components/PreviewBanner.tsx",
  "src/components/motion",
  "src/components/themes",
  "src/data/prospects",
];

for (const rel of copyPaths) {
  const srcPath = path.join(root, rel);
  const destPath = path.join(outDir, rel);
  if (fs.existsSync(srcPath)) {
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.cpSync(srcPath, destPath, { recursive: true });
  }
}

// Create standalone home page serving this client directly at `/`
const standalonePage = `import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProspectBySlug } from "@/data/prospects";
import { TradeSiteRenderer } from "@/components/themes/TradeSiteRenderer";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";

const CLIENT_SLUG = ${JSON.stringify(slug)};

export function generateMetadata(): Metadata {
  const config = getProspectBySlug(CLIENT_SLUG);
  if (!config) return { title: "Website" };
  return {
    title: \`\${config.businessName} | \${config.city}, \${config.state}\`,
    description: config.heroSubheadline,
  };
}

export default function ClientHomePage() {
  const config = getProspectBySlug(CLIENT_SLUG);
  if (!config) notFound();
  return (
    <SmoothScrollEngine>
      <TradeSiteRenderer config={config} />
    </SmoothScrollEngine>
  );
}
`;

fs.writeFileSync(path.join(outDir, "src", "app", "page.tsx"), standalonePage, "utf8");
fs.writeFileSync(
  path.join(outDir, ".env.production"),
  "NEXT_PUBLIC_CLIENT_MODE=true\n",
  "utf8"
);

console.log(`Exported standalone client project to: ${outDir}`);
console.log("Next steps:");
console.log(`  1. cd exports/${slug}`);
console.log("  2. Push to a new GitHub repo and import in Vercel");
console.log("  3. Attach the client's custom domain in Vercel");
