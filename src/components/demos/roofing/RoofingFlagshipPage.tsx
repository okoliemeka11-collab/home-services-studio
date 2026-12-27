import { PreviewBanner } from "@/components/PreviewBanner";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { RoofingHeader } from "@/components/demos/roofing/RoofingHeader";
import { RoofingHero } from "@/components/demos/roofing/RoofingHero";
import { RoofingHowItWorksAndProjects } from "@/components/demos/roofing/RoofingHowItWorksAndProjects";
import { RoofingKpiAndComparison } from "@/components/demos/roofing/RoofingKpiAndComparison";
import { RoofingDenverMapAndEstimator } from "@/components/demos/roofing/RoofingDenverMapAndEstimator";
import { RoofingFaqAndFooter } from "@/components/demos/roofing/RoofingFaqAndFooter";

export function RoofingFlagshipPage() {
  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-[#F7F6F5] text-[#0B0D0E] overflow-x-clip">
        <PreviewBanner businessName="Front Range Roofing & Exterior" isDemo />
        <RoofingHeader />
        <main>
          <RoofingHero />
          <RoofingHowItWorksAndProjects />
          <RoofingKpiAndComparison />
          <RoofingDenverMapAndEstimator />
          <RoofingFaqAndFooter />
        </main>
      </div>
    </SmoothScrollEngine>
  );
}
