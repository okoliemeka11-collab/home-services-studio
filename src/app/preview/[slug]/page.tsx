import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllProspectSlugs, getProspectBySlug } from "@/data/prospects";
import { getDynamicPreviewBySlug } from "@/lib/dynamic-previews";
import { PlumbingFlagshipPage } from "@/components/demos/plumbing/PlumbingFlagshipPage";
import { RoofingFlagshipPage } from "@/components/demos/roofing/RoofingFlagshipPage";
import { HvacFlagshipPage } from "@/components/demos/hvac/HvacFlagshipPage";
import { TradeSiteRenderer } from "@/components/themes/TradeSiteRenderer";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";

export const dynamicParams = true;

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

  if (slug !== "demo-plumbing" && slug !== "demo-roofing" && slug !== "demo-hvac") {
    const dyn = getDynamicPreviewBySlug(slug);
    if (dyn) {
      const tradeLabel =
        dyn.trade === "hvac"
          ? "heating and cooling"
          : dyn.trade === "roofing"
            ? "roofing and exterior"
            : "plumbing and drain";
      return {
        title: `${dyn.businessName} | ${dyn.city}, ${dyn.state}`,
        description: `Licensed ${tradeLabel} service in ${dyn.city}, ${dyn.state}. Upfront flat-rate pricing and fast local dispatch.`,
      };
    }
  }

  const config = getProspectBySlug(slug);
  if (!config) {
    return { title: "Preview Not Found" };
  }
  return {
    title: `${config.businessName} | ${config.city}, ${config.state}`,
    description: config.heroSubheadline,
  };
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = await params;

  // Zero shared templates: every flagship demo is an independent bespoke build
  if (slug === "demo-plumbing") {
    return <PlumbingFlagshipPage />;
  }
  if (slug === "demo-roofing") {
    return <RoofingFlagshipPage />;
  }
  if (slug === "demo-hvac") {
    return <HvacFlagshipPage />;
  }

  const dyn = getDynamicPreviewBySlug(slug);
  if (dyn) {
    if (dyn.trade === "plumbing") {
      return <PlumbingFlagshipPage prospect={dyn} />;
    }
    if (dyn.trade === "hvac") {
      return <HvacFlagshipPage prospect={dyn} />;
    }
    if (dyn.trade === "roofing") {
      return <RoofingFlagshipPage prospect={dyn} />;
    }
  }

  const config = getProspectBySlug(slug);
  if (!config) {
    notFound();
  }

  return (
    <SmoothScrollEngine>
      <TradeSiteRenderer config={config} />
    </SmoothScrollEngine>
  );
}
