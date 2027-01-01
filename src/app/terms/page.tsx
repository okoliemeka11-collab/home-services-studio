import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { FieldwardLogo } from "@/components/fieldward/FieldwardLogo";
import { STUDIO_EMAIL } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Terms of Service | Fieldward",
  description:
    "Plain-English terms for Fieldward website setup, Care & Conversion plans, fair-use edits, and ownership.",
};

export default function TermsPage() {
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
          Plain English Terms
        </p>
        <h1 className="mt-3 font-sans font-semibold text-[38px] sm:text-[50px] leading-[1.06] tracking-[-0.03em] text-[#0E1116]">
          Terms of Service
        </h1>
        <p className="mt-3 text-[13px] font-mono text-[#525866]">
          Last updated: January 2027
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.7] text-[#525866]">
          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              1. One-Time Setup Plans (Preview First)
            </h2>
            <p className="mt-2">
              Every plan begins with a free live concept preview on your phone
              delivered within 48 hours. You only pay the one-time setup fee
              after approving your preview: Essential ($695 standard, or $450
              Founding Partner Rate strictly limited to the first 5 Founding
              Partners total), Growth Dispatcher ($995, including 3 City &amp;
              Service SEO + AI search pages), or Fleet &amp; Multi-Trade
              ($2,495, including up to 8 pages, quote calculator, and CRM lead
              routing).
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              2. Care &amp; Conversion Plans (Fair-Use Edit Policy)
            </h2>
            <p className="mt-2">
              Monthly Care &amp; Conversion plans begin once your site launches
              on your domain: Essential is $49/month locked for life for the
              first 5 Founding Partners (standard $79/month) with up to 2 small
              email edits/month; Growth Dispatcher is $129/month ($1,290/year)
              with ongoing small edits, seasonal swaps, and monthly call-click
              summaries; Fleet &amp; Multi-Trade is $199/month optional
              ($1,990/year) with same-day priority email edits.
            </p>
            <p className="mt-3">
              Small email edits cover text updates, business hours, phone
              numbers, customer reviews, photo swaps, or seasonal promo banners
              taking under 45 minutes, processed{" "}
              <strong className="text-[#0E1116]">
                one active request at a time
              </strong>{" "}
              (typical 24 to 48 hour turnaround). Structural redesigns, new
              multi-page builds, custom integrations, or logo redesigns are
              quoted separately before work begins. If launch takes longer than
              48 hours after DNS confirmation or scores under 90 on Google
              mobile speed, your first 2 months of care are free.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              3. Your Domain Always Stays Yours
            </h2>
            <p className="mt-2">
              Your domain name stays inside your own registrar account (such as
              GoDaddy, Namecheap, or Cloudflare). Fieldward never transfers your
              domain or requests your registrar password. Launching only
              requires pointing DNS records to your live site.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              4. Refunds, Post-Approval Boundary &amp; Ownership
            </h2>
            <p className="mt-2">
              If you pay a setup fee and change your mind before launch and DNS
              cutover work begins, email{" "}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-[#0E1116] underline underline-offset-4 hover:text-[#2546F0]"
              >
                {STUDIO_EMAIL}
              </a>{" "}
              for a full refund. Once you approve your preview and launch work
              begins, the one-time setup fee is non-refundable. Rights to your
              finished site files and exported code transfer to you upon
              cleared, undisputed payment. There are no 12-month contracts or
              lock-ins on Care &amp; Conversion plans; cancel anytime in 1
              click via your Stripe Billing Portal or by email, and billing stops
              at the end of your current paid period.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              5. Concept Previews
            </h2>
            <p className="mt-2">
              Speculative preview links created for evaluation are private,
              non-indexed concept mockups prepared solely to show how a mobile
              redesign could look. They are not affiliated with or endorsed by
              the listed business unless approved for launch. Email{" "}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-[#0E1116] underline underline-offset-4 hover:text-[#2546F0]"
              >
                {STUDIO_EMAIL}
              </a>{" "}
              and any concept preview will be removed promptly.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              6. Limitation of Liability &amp; Governing Law
            </h2>
            <p className="mt-2">
              Fieldward provides websites and care plans in good faith, without
              guaranteeing specific search rankings, ad performance, or revenue
              volumes. To the maximum extent permitted by law, Fieldward&apos;s
              total liability for any claim arising from these terms or services
              is limited to the fees actually paid to Fieldward during the 90
              days prior to the claim. These terms are governed by the laws of
              England and Wales.
            </p>
          </section>

          <section className="border-t border-[#E4E2DC] pt-6">
            <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[#0E1116]">
              7. Contact
            </h2>
            <p className="mt-2">
              All preview reviews, launch steps, and updates are handled
              directly over email with Fieldward (operated by Emeka Okoli).
              Questions? Email{" "}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-[#0E1116] underline underline-offset-4 hover:text-[#2546F0]"
              >
                {STUDIO_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
