import Link from "next/link";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { buildStripePaymentUrl } from "@/lib/stripe-links";

interface PreviewBannerProps {
  businessName: string;
  isDemo?: boolean;
  slug?: string;
  contactEmail?: string;
}

export function PreviewBanner({
  businessName,
  isDemo,
  slug,
  contactEmail,
}: PreviewBannerProps) {
  if (process.env.NEXT_PUBLIC_CLIENT_MODE === "true") {
    return null;
  }

  const goLiveHref = buildStripePaymentUrl("setup", {
    slug,
    email: contactEmail,
  });

  const tweaksGmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    "okoli.emeka11@gmail.com"
  )}&su=${encodeURIComponent(`Tweaks for ${businessName} preview`)}`;

  return (
    <div className="bg-[#2B2520] text-[#FAF9F6] border-b border-white/15">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-2 sm:py-2.5 text-[11px] sm:text-sm">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E09158]/20 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#E09158] shrink-0">
            <Sparkles className="h-3 w-3" />
            {isDemo ? "Demo Makeover" : "Live Preview"}
          </span>
          <span className="text-[#DFD7CE] leading-snug">
            Preview for <strong className="text-white">{businessName}</strong>
            <span className="hidden sm:inline">
              {" "}
              by Fieldward · Plans from $450 + $49/mo
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 shrink-0">
          {isDemo ? (
            <Link
              href="/#pricing"
              className="inline-flex items-center gap-1 bg-[#E09158] px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#1B1714] hover:bg-[#eab083] transition whitespace-nowrap"
            >
              Request One Like This
            </Link>
          ) : (
            <>
              <a
                href={tweaksGmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#DFD7CE] hover:text-white underline underline-offset-4 whitespace-nowrap"
              >
                Request Tweaks
              </a>
              <a
                href={goLiveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#E09158] px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#1B1714] hover:bg-[#eab083] transition whitespace-nowrap"
              >
                <span>Go Live ($450)</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </>
          )}

          <Link
            href="/"
            className="inline-flex items-center gap-1 bg-white/10 px-2 py-1 text-[11px] sm:text-xs font-medium text-[#FAF9F6] hover:bg-white/20 transition whitespace-nowrap"
          >
            <ArrowLeft className="h-3 w-3" />
            Studio
          </Link>
        </div>
      </div>
    </div>
  );
}
