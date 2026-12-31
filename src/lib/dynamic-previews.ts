import generatedProspectsData from "@/data/generated-prospects.json";

export interface DynamicPreviewProfile {
  slug: string;
  businessName: string;
  shortBrand: string;
  trade: "plumbing" | "hvac" | "roofing";
  city: string;
  state: string;
  phone: string;
  phoneHref: string;
  licenseNumber: string;
  rating: string;
  reviewCount: string;
  yearsLabel: string;
  contactEmail?: string;
  currentUrl?: string;
  isDemo: false;
}

const profiles = generatedProspectsData as DynamicPreviewProfile[];

const profileMap = new Map<string, DynamicPreviewProfile>(
  profiles.map((p) => [p.slug, p])
);

export function getDynamicPreviewBySlug(
  slug: string
): DynamicPreviewProfile | undefined {
  return profileMap.get(slug);
}

export function getAllDynamicPreviewSlugs(): string[] {
  return profiles.map((p) => p.slug);
}
