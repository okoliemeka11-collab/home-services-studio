import { RingbaseHeader } from "@/components/ringbase/RingbaseHeader";
import { RingbaseHero } from "@/components/ringbase/RingbaseHero";
import { RingbaseBrandVideoBand } from "@/components/ringbase/RingbaseBrandVideoBand";
import { RingbaseDualSplit } from "@/components/ringbase/RingbaseDualSplit";
import { RingbaseVideoCarousel } from "@/components/ringbase/RingbaseVideoCarousel";
import { RingbaseCaseCards } from "@/components/ringbase/RingbaseCaseCards";
import { RingbaseIntegrationsPricing } from "@/components/ringbase/RingbaseIntegrationsPricing";
import { RingbaseFooter } from "@/components/ringbase/RingbaseFooter";
import { PreviewRequestModal } from "@/components/studio/PreviewRequestModal";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#111315] overflow-x-clip">
      <RingbaseHeader />
      <main>
        <RingbaseHero />
        <RingbaseBrandVideoBand />
        <RingbaseDualSplit />
        <RingbaseVideoCarousel />
        <RingbaseCaseCards />
        <RingbaseIntegrationsPricing />
      </main>
      <RingbaseFooter />
      <PreviewRequestModal />
    </div>
  );
}
