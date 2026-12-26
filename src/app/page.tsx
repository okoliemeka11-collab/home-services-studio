import { LenisProvider } from "@/components/studio/LenisProvider";
import { ArchitecturalHeader } from "@/components/studio/ArchitecturalHeader";
import { StudioHero } from "@/components/studio/StudioHero";
import { EditorialApproach } from "@/components/studio/EditorialApproach";
import { BentoShowcase } from "@/components/studio/BentoShowcase";
import { PricingPaybackBand } from "@/components/studio/PricingPaybackBand";
import { StudioFooter } from "@/components/studio/StudioFooter";

export default function StudioHomePage() {
  return (
    <LenisProvider>
      <div className="min-h-screen bg-[#FAF9F6] text-[#1B1714] overflow-x-hidden">
        <ArchitecturalHeader />
        <main>
          <StudioHero />
          <EditorialApproach />
          <BentoShowcase />
          <PricingPaybackBand />
        </main>
        <StudioFooter />
      </div>
    </LenisProvider>
  );
}
