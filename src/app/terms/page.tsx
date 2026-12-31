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
              1. One-Time Setup ($450 Flat)
            </h2>
            <p className="mt-2">
              You only pay the $450 flat setup fee after reviewing your working
              preview link and deciding you want to launch it on your own
              domain. The setup fee covers finalizing your approved design,
              wiring your quote form to your inbox, and preparing the site for
              your custom domain.
            </p>
          </section>

          <section className="border-t border-black/10 pt-6">
            <h2 className="font-serif text-[26px] text-[#1B1714]">
              2. Hosting &amp; Care Plan ($49/Month, Optional)
            </h2>
            <p className="mt-2">
              The $49/month plan starts once your site is live on your domain.
              It covers fast cloud hosting, SSL security certificates, basic
              uptime monitoring, and small text or photo edits requested over
              email (such as hours, phone numbers, service areas, or fresh job
              photos). Major redesigns or brand-new pages can be quoted
              separately over email before any work starts.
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
              4. Refunds &amp; Cancellation
            </h2>
            <p className="mt-2">
              If you pay the $450 setup fee and change your mind before
              standalone launch work begins, email{" "}
              <a
                href="mailto:okoli.emeka11@gmail.com"
                className="text-[#1B1714] underline underline-offset-4"
              >
                okoli.emeka11@gmail.com
              </a>{" "}
              for a full refund. For the $49/month hosting plan, there is no
              contract or lock-in. You can cancel anytime from your Stripe
              Billing Portal or by sending a quick email, and billing stops at
              the end of your current paid period.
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
