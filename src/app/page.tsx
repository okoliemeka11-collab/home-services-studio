import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { CurtainPreloader } from "@/components/motion/MotionPrimitives";
import { ArchitecturalHeader } from "@/components/studio/ArchitecturalHeader";
import { StudioHero } from "@/components/studio/StudioHero";
import { EditorialApproach } from "@/components/studio/EditorialApproach";
import { BentoShowcase } from "@/components/studio/BentoShowcase";
import { PricingPaybackBand } from "@/components/studio/PricingPaybackBand";
import { WordmarkInterlude } from "@/components/studio/WordmarkInterlude";
import { StudioFooter } from "@/components/studio/StudioFooter";
import { PreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export default function StudioHomePage() {
  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-[#2B2520] text-[#1B1714] overflow-x-clip">
        <CurtainPreloader />
        <ArchitecturalHeader />
        {/* Main content sheet sits at z-10 above the M17 parallaxing espresso footer */}
        <main className="relative z-10 bg-white">
          <StudioHero />
          <EditorialApproach />
          <BentoShowcase />
          <PricingPaybackBand />
          <WordmarkInterlude />
        </main>
        <StudioFooter />
        <PreviewRequestModal />
      </div>
    </SmoothScrollEngine>
  );
}
