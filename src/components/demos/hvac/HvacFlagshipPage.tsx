import { PreviewBanner } from "@/components/PreviewBanner";
import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { HvacHeader } from "@/components/demos/hvac/HvacHeader";
import { HvacHeroAndFamily } from "@/components/demos/hvac/HvacHeroAndFamily";
import { HvacUseCasePopups } from "@/components/demos/hvac/HvacUseCasePopups";
import { HvacTelemetryAccordion } from "@/components/demos/hvac/HvacTelemetryAccordion";
import { HvacComparisonAndFooter } from "@/components/demos/hvac/HvacComparisonAndFooter";

export function HvacFlagshipPage() {
  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-white text-[#1F1F1F] overflow-x-clip">
        <PreviewBanner businessName="Summit Air & Heating" isDemo />
        <HvacHeader />
        <main>
          <HvacHeroAndFamily />
          <HvacUseCasePopups />
          <HvacTelemetryAccordion />
          <HvacComparisonAndFooter />
        </main>
      </div>
    </SmoothScrollEngine>
  );
}
