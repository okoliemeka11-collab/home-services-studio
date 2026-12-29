import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | Emeka Okoli Studio",
  description:
    "How Emeka Okoli Studio handles business contact info, onboarding details, and Stripe payments.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1B1714]">
      <header className="border-b border-black/10 bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 sm:px-8 py-5">
          <Link
            href="/"
            className="flex items-center gap-3 text-[#1B1714] hover:opacity-75 transition-opacity"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center bg-[#2B2520] font-serif text-[16px] text-[#FAF9F6]">
              EO
            </span>
            <span className="text-[14px] font-medium tracking-tight">
              Emeka Okoli Studio
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] hover:text-[#1B1714] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Studio
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 sm:px-8 py-14 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B86B35]">
          Plain English Privacy
        </p>
        <h1 className="mt-3 font-serif font-light text-[40px] sm:text-[54px] leading-[1.03] tracking-[-0.02em]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-[13px] font-mono text-[#8E847A]">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.7] text-[#4A423B]">
          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              1. What Information Is Collected
            </h2>
            <p className="mt-2">
              When you request a website preview, complete domain onboarding,
              or pay for setup or hosting, I collect only the basic details
              needed to build and launch your site: your name, business name,
              email address, website domain, registrar name, and any photos or
              notes you email over.
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              2. Payments &amp; Card Data
            </h2>
            <p className="mt-2">
              All card payments, receipts, billing addresses, and subscriptions
              are processed directly by Stripe. Your credit or debit card number
              is never seen or stored on this website.
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              3. Never Sold or Shared
            </h2>
            <p className="mt-2">
              Your email, business details, and client data are never sold,
              rented, or shared with ad networks or data brokers. Form
              submissions are routed strictly to my studio inbox so I can reply
              to your request.
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              4. Removing Your Info
            </h2>
            <p className="mt-2">
              If you want any preview page, form submission, or email details
              removed, send a quick note to{" "}
              <a
                href="mailto:okoli.emeka11@gmail.com"
                className="text-[#1B1714] underline underline-offset-4"
              >
                okoli.emeka11@gmail.com
              </a>{" "}
              and I will delete it promptly.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
