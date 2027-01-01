import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { FieldwardLogo } from "@/components/fieldward/FieldwardLogo";
import { STUDIO_EMAIL } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy Policy | Fieldward",
  description:
    "How Fieldward handles business contact info, onboarding details, anonymous telemetry, and Stripe payments.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0E1116]">
      <header className="border-b border-[#E4E2DC] bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 sm:px-8 py-5">
          <Link
            href="/"
            className="hover:opacity-80 transition-opacity"
            aria-label="Fieldward home"
          >
            <FieldwardLogo variant="dark" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#525866] hover:text-[#0E1116] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Fieldward
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-14 sm:py-20">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2546F0]">
          Plain English Privacy
        </p>
        <h1 className="mt-3 font-sans font-semibold text-[38px] sm:text-[50px] leading-[1.06] tracking-[-0.03em] text-[#0E1116]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-[13px] font-mono text-[#525866]">
          Last updated: January 2027
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.7] text-[#525866]">
          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              1. What Information Is Collected
            </h2>
            <p className="mt-2">
              When you request a website preview, complete domain onboarding,
              or pay for setup or a Care &amp; Conversion plan, Fieldward
              collects only the basic details needed to build and launch your
              site: your name, business name, email address, website domain,
              registrar name, and any photos or notes you email over.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              2. Payments &amp; Card Data
            </h2>
            <p className="mt-2">
              All card payments, receipts, billing addresses, and subscriptions
              are processed directly by Stripe. Your credit or debit card number
              is never seen or stored on this website.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              3. Lightweight Preview &amp; Call-Click Telemetry
            </h2>
            <p className="mt-2">
              Preview pages record basic, cookie-free engagement counts (such as
              whether a preview link was opened or a click-to-call button was
              tapped) so Fieldward can track demo delivery and provide monthly
              call-click summaries to active clients. No third-party advertising
              pixels or cross-site trackers are used.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              4. Never Sold or Shared
            </h2>
            <p className="mt-2">
              Your email, business details, and client data are never sold,
              rented, or shared with ad networks or data brokers. Form
              submissions are routed strictly to the Fieldward inbox so I can
              reply to your request.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              5. Removing Your Info
            </h2>
            <p className="mt-2">
              If you want any concept preview page, form submission, or email
              details removed, send a quick note to{" "}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-[#0E1116] underline underline-offset-4 hover:text-[#2546F0]"
              >
                {STUDIO_EMAIL}
              </a>{" "}
              and I will delete it promptly.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
