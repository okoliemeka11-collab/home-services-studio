import type { ProspectSiteConfig } from "@/types/prospect";
import { demoPlumbing } from "./demo-plumbing";
import { demoRoofing } from "./demo-roofing";
import { demoHvac } from "./demo-hvac";

export const prospects: Record<string, ProspectSiteConfig> = {
  [demoPlumbing.slug]: demoPlumbing,
  [demoRoofing.slug]: demoRoofing,
  [demoHvac.slug]: demoHvac,
};

export function getProspectBySlug(slug: string): ProspectSiteConfig | undefined {
  return prospects[slug];
}

export function getAllProspectSlugs(): string[] {
  return Object.keys(prospects);
}

export function getDemoProspects(): ProspectSiteConfig[] {
  return Object.values(prospects).filter((p) => p.isDemo);
}
