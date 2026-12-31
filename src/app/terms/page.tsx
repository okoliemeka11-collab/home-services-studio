import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | Fieldward",
  description:
    "Plain English terms for Fieldward website setup and monthly hosting.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0E1116]">
      <header className="border-b border-[#E4E2DC] bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-5 sm:px-8 py-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#0E1116] hover:opacity-80 transition-opacity"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E1116] text-xs font-bold text-[#C8F31D]">
              F
            </span>
            <span className="text-[17px] font-bold tracking-[-0.03em]">
              Fieldward
            </span>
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
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B86B35]">
          Plain English Terms
        </p>
        <h1 className="mt-3 font-serif font-light text-[40px] sm:text-[54px] leading-[1.03] tracking-[-0.02em]">
          Terms of Service
        </h1>
        <p className="mt-3 text-[13px] font-mono text-[#8E847A]">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.7] text-[#4A423B]">
          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              1. One-Time Setup Plans (Preview First)
            </h2>
            <p className="mt-2">
              Every plan begins with a free live preview on your phone delivered
              within 48 hours. You only pay the one-time setup fee after
              approving your preview: Essential ($695 standard, or $450 Founding
              Crew Rate for up to 5 new partners per month), Growth Dispatcher
              ($995, including 3 City &amp; Service SEO + AI search pages), or
              Fleet &amp; Multi-Trade ($2,495, including up to 8 pages, quote
              calculator, and CRM lead routing).
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              2. Hosting, Care &amp; Speed Guarantee
            </h2>
            <p className="mt-2">
              Monthly care starts once your site is live on your domain:
              Essential is $49/month locked for life on the Founding Rate
              (standard $79/month) with up to 2 small email edits/month; Growth
              Dispatcher is $129/month ($1,290/year) with unlimited 24-hour
              small edits, seasonal swaps, and monthly call-click summaries;
              Fleet &amp; Multi-Trade is $199/month optional ($1,990/year) with
              same-day priority email edits. If launch takes longer than 48
              hours after DNS confirmation or scores under 90 on Google mobile
              speed, your first 2 months of care are free.
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              3. Your Domain Always Stays Yours
            </h2>
            <p className="mt-2">
              Your domain name stays inside your own registrar account (such as
              GoDaddy, Namecheap, or Cloudflare). I do not transfer your domain
              or ask for your registrar password. Launching only requires
              pointing two DNS records to your new site.
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              4. Refunds, Full Ownership &amp; Cancellation
            </h2>
            <p className="mt-2">
              If you pay a setup fee and change your mind before standalone
              launch work begins, email{" "}
              <a
                href="mailto:okoli.emeka11@gmail.com"
                className="text-[#1B1714] underline underline-offset-4"
              >
                okoli.emeka11@gmail.com
              </a>{" "}
              for a full refund. There are no 12-month contracts or lock-ins on
              any hosting plan. You can cancel in 1 click from your Stripe
              Billing Portal or by email, billing stops at the end of your
              current paid period, and you can request a clean export of your
              full site files anytime at no ransom fee.
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              5. How We Work Together
            </h2>
            <p className="mt-2">
              All communication, preview reviews, launch steps, and updates are
              handled directly over email with Fieldward (operated by Emeka
              Okoli) so pricing stays low and changes stay easy to track around
              your job schedule.
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              6. Contact
            </h2>
            <p className="mt-2">
              Questions about these terms? Email{" "}
              <a
                href="mailto:okoli.emeka11@gmail.com"
                className="text-[#1B1714] underline underline-offset-4"
              >
                okoli.emeka11@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
