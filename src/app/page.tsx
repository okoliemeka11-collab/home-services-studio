import { RingbaseHeader } from "@/components/ringbase/RingbaseHeader";
import { RingbaseHero } from "@/components/ringbase/RingbaseHero";
import { RingbaseProofStrip } from "@/components/ringbase/RingbaseProofStrip";
import { RingbaseWorkflow } from "@/components/ringbase/RingbaseWorkflow";
import { RingbaseDemosGrid } from "@/components/ringbase/RingbaseDemosGrid";
import { RingbaseRoiBand } from "@/components/ringbase/RingbaseRoiBand";
import { RingbaseComparison } from "@/components/ringbase/RingbaseComparison";
import { RingbasePricingFaq } from "@/components/ringbase/RingbasePricingFaq";
import { RingbaseFooter } from "@/components/ringbase/RingbaseFooter";
import { PreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0F172A] overflow-x-clip">
      <RingbaseHeader />
      <main>
        <RingbaseHero />
        <RingbaseProofStrip />
        <RingbaseWorkflow />
        <RingbaseDemosGrid />
        <RingbaseRoiBand />
        <RingbaseComparison />
        <RingbasePricingFaq />
      </main>
      <RingbaseFooter />
      <PreviewRequestModal />
    </div>
  );
}
