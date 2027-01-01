import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllProspectSlugs, getProspectBySlug } from "@/data/prospects";
import { getDynamicPreviewBySlug } from "@/lib/dynamic-previews";
import { PlumbingFlagshipPage } from "@/components/demos/plumbing/PlumbingFlagshipPage";
import { RoofingFlagshipPage } from "@/components/demos/roofing/RoofingFlagshipPage";
import { HvacFlagshipPage } from "@/components/demos/hvac/HvacFlagshipPage";
import { TradeSiteRenderer } from "@/components/themes/TradeSiteRenderer";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { SiteTelemetry } from "@/components/analytics/SiteTelemetry";
import { SITE_URL } from "@/lib/brand";

export const dynamicParams = true;

const DEMO_SLUGS = new Set(["demo-plumbing", "demo-roofing", "demo-hvac"]);

function tradeSchemaType(trade: string): string {
  const t = String(trade || "").toLowerCase();
  if (t.includes("hvac") || t.includes("air") || t.includes("heat")) {
    return "HVACContractor";
  }
  if (t.includes("roof")) {
    return "RoofingContractor";
  }
  return "Plumber";
}

function buildLocalBusinessSchema(opts: {
  slug: string;
  businessName: string;
  trade: string;
  city: string;
  state: string;
  phone?: string;
  rating?: string;
  reviewCount?: string;
}) {
  const cleanReviewCount = opts.reviewCount
    ? Number(String(opts.reviewCount).replace(/[^0-9]/g, ""))
    : 0;
  const cleanRating = opts.rating ? Number(opts.rating) : 0;

  return {
    "@context": "https://schema.org",
    "@type": tradeSchemaType(opts.trade),
    name: opts.businessName,
    url: `${SITE_URL}/preview/${opts.slug}`,
    ...(opts.phone ? { telephone: opts.phone } : {}),
    areaServed: {
      "@type": "City",
      name: `${opts.city}, ${opts.state}`,
    },
    ...(cleanRating > 0 && cleanReviewCount > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: cleanRating,
            reviewCount: cleanReviewCount,
          },
        }
      : {}),
  };
}

interface PreviewPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProspectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PreviewPageProps): Promise<Metadata> {
  const { slug } = await params;
  const isDemo = DEMO_SLUGS.has(slug);
  const robotsRule = isDemo
    ? undefined
    : {
        index: false,
        follow: false,
        nocache: true,
      };

  if (!isDemo) {
    const dyn = getDynamicPreviewBySlug(slug);
    if (dyn) {
      const tradeLabel =
        dyn.trade === "hvac"
          ? "heating and cooling"
          : dyn.trade === "roofing"
            ? "roofing and exterior"
            : "plumbing and drain";
      return {
        title: `${dyn.businessName} | ${dyn.city}, ${dyn.state} (Concept Preview)`,
        description: `Private concept preview for ${dyn.businessName}, licensed ${tradeLabel} service in ${dyn.city}, ${dyn.state}.`,
        robots: robotsRule,
      };
    }
  }

  const config = getProspectBySlug(slug);
  if (!config) {
    return { title: "Preview Not Found", robots: { index: false, follow: false } };
  }
  return {
    title: isDemo
      ? `${config.businessName} | ${config.city}, ${config.state}`
      : `${config.businessName} | ${config.city}, ${config.state} (Concept Preview)`,
    description: config.heroSubheadline,
    ...(robotsRule ? { robots: robotsRule } : {}),
  };
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = await params;

  // Zero shared templates: every flagship demo is an independent bespoke build
  if (slug === "demo-plumbing") {
    const schema = buildLocalBusinessSchema({
      slug,
      businessName: "Red River Plumbing & Drain",
      trade: "plumbing",
      city: "Austin",
      state: "TX",
      phone: "(512) 555-0148",
      rating: "4.9",
      reviewCount: "312",
    });
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <SiteTelemetry slug={slug} businessName="Red River Plumbing & Drain" isDemo />
        <PlumbingFlagshipPage />
      </>
    );
  }
  if (slug === "demo-roofing") {
    const schema = buildLocalBusinessSchema({
      slug,
      businessName: "Front Range Roofing & Exterior",
      trade: "roofing",
      city: "Denver",
      state: "CO",
      phone: "(303) 555-0194",
      rating: "4.9",
      reviewCount: "248",
    });
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <SiteTelemetry slug={slug} businessName="Front Range Roofing & Exterior" isDemo />
        <RoofingFlagshipPage />
      </>
    );
  }
  if (slug === "demo-hvac") {
    const schema = buildLocalBusinessSchema({
      slug,
      businessName: "Summit Air & Heating",
      trade: "hvac",
      city: "Phoenix",
      state: "AZ",
      phone: "(602) 555-0172",
      rating: "4.9",
      reviewCount: "418",
    });
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <SiteTelemetry slug={slug} businessName="Summit Air & Heating" isDemo />
        <HvacFlagshipPage />
      </>
    );
  }

  const dyn = getDynamicPreviewBySlug(slug);
  if (dyn) {
    const schema = buildLocalBusinessSchema({
      slug: dyn.slug,
      businessName: dyn.businessName,
      trade: dyn.trade,
      city: dyn.city,
      state: dyn.state,
      phone: dyn.phone,
      rating: dyn.rating,
      reviewCount: dyn.reviewCount,
    });
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <SiteTelemetry slug={dyn.slug} businessName={dyn.businessName} isDemo={false} />
        {dyn.trade === "plumbing" ? (
          <PlumbingFlagshipPage prospect={dyn} />
        ) : dyn.trade === "hvac" ? (
          <HvacFlagshipPage prospect={dyn} />
        ) : (
          <RoofingFlagshipPage prospect={dyn} />
        )}
      </>
    );
  }

  const config = getProspectBySlug(slug);
  if (!config) {
    notFound();
  }

  const schema = buildLocalBusinessSchema({
    slug: config.slug,
    businessName: config.businessName,
    trade: config.trade,
    city: config.city,
    state: config.state,
    phone: config.phone,
  });

  return (
    <SmoothScrollEngine>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <SiteTelemetry slug={config.slug} businessName={config.businessName} isDemo={false} />
      <TradeSiteRenderer config={config} />
    </SmoothScrollEngine>
  );
}
