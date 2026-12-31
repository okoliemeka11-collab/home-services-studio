import { Suspense } from "react";
import type { Metadata } from "next";
import { ThankYouOnboarding } from "@/components/studio/ThankYouOnboarding";

export const metadata: Metadata = {
  title: "Thank You | Fieldward",
  description:
    "Next steps after confirming your Fieldward website setup or care plan.",
};

export default function ThankYouPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center font-mono text-xs uppercase tracking-[0.14em] text-[#525866]">
          Loading next steps...
        </div>
      }
    >
      <ThankYouOnboarding />
    </Suspense>
  );
}
