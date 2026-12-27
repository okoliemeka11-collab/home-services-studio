import { PreviewBanner } from "@/components/PreviewBanner";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { PlumbingHeader } from "@/components/demos/plumbing/PlumbingHeader";
import { PlumbingHero } from "@/components/demos/plumbing/PlumbingHero";
import { PlumbingSystemsSwitcher } from "@/components/demos/plumbing/PlumbingSystemsSwitcher";
import { PlumbingIsometricSplit } from "@/components/demos/plumbing/PlumbingIsometricSplit";
import { PlumbingSpotlightMasonry } from "@/components/demos/plumbing/PlumbingSpotlightMasonry";
import { PlumbingRichSplitAndBento } from "@/components/demos/plumbing/PlumbingRichSplitAndBento";
import { PlumbingDispatchIntake } from "@/components/demos/plumbing/PlumbingDispatchIntake";

export function PlumbingFlagshipPage() {
  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-white text-[#0B0D0E] overflow-x-clip">
        <PreviewBanner businessName="Red River Plumbing & Drain" isDemo />
        <PlumbingHeader />
        <main>
          <PlumbingHero />
          <PlumbingSystemsSwitcher />
          <PlumbingIsometricSplit />
          <PlumbingSpotlightMasonry />
          <PlumbingRichSplitAndBento />
          <PlumbingDispatchIntake />
        </main>
      </div>
    </SmoothScrollEngine>
  );
}
