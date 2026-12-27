import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllProspectSlugs, getProspectBySlug } from "@/data/prospects";
import { PlumbingFlagshipPage } from "@/components/demos/plumbing/PlumbingFlagshipPage";
import { RoofingFlagshipPage } from "@/components/demos/roofing/RoofingFlagshipPage";
import { HvacFlagshipPage } from "@/components/demos/hvac/HvacFlagshipPage";
import { TradeSiteRenderer } from "@/components/themes/TradeSiteRenderer";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";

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
  const config = getProspectBySlug(slug);
  if (!config) {
    return { title: "Preview Not Found" };
  }
  return {
    title: `${config.businessName} — ${config.city}, ${config.state}`,
    description: config.heroSubheadline,
  };
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = await params;
  const config = getProspectBySlug(slug);

  if (!config) {
    notFound();
  }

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

  return (
    <SmoothScrollEngine>
      <TradeSiteRenderer config={config} />
    </SmoothScrollEngine>
  );
}
