import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { FieldwardHeader } from "@/components/fieldward/FieldwardHeader";
import { FieldwardHero } from "@/components/fieldward/FieldwardHero";
import { FieldwardFeatureDuo } from "@/components/fieldward/FieldwardFeatureDuo";
import { FieldwardShowcaseCarousel } from "@/components/fieldward/FieldwardShowcaseCarousel";
import { FieldwardInteractiveSplit } from "@/components/fieldward/FieldwardInteractiveSplit";
import { FieldwardTradesExpander } from "@/components/fieldward/FieldwardTradesExpander";
import { FieldwardPricingBand } from "@/components/fieldward/FieldwardPricingBand";
import { FieldwardClosingCta } from "@/components/fieldward/FieldwardClosingCta";
import { FieldwardFooter } from "@/components/fieldward/FieldwardFooter";
import { PreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export default function HomePage() {
  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-white text-[#0E1116] overflow-x-clip">
        <FieldwardHeader />
        <main>
          <FieldwardHero />
          <FieldwardFeatureDuo />
          <FieldwardShowcaseCarousel />
          <FieldwardInteractiveSplit />
          <FieldwardTradesExpander />
          <FieldwardPricingBand />
          <FieldwardClosingCta />
        </main>
        <FieldwardFooter />
        <PreviewRequestModal />
      </div>
    </SmoothScrollEngine>
  );
}
