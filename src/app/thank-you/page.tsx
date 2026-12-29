import { Suspense } from "react";
import type { Metadata } from "next";
import { ThankYouOnboarding } from "@/components/studio/ThankYouOnboarding";

export const metadata: Metadata = {
  title: "Thank You | Emeka Okoli Studio",
  description:
    "Payment confirmed. Share your domain registrar details to put your new website live.",
};

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center p-8 text-[#635A51] font-mono text-[12px] uppercase tracking-[0.12em]">
          Loading confirmation...
        </div>
      }
    >
      <ThankYouOnboarding />
    </Suspense>
  );
}
