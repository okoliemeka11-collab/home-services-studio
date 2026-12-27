import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

interface PreviewBannerProps {
  businessName: string;
  isDemo?: boolean;
}

export function PreviewBanner({ businessName, isDemo }: PreviewBannerProps) {
  if (process.env.NEXT_PUBLIC_CLIENT_MODE === "true") {
    return null;
  }

  return (
    <div className="bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-4 py-1.5 sm:py-2.5 text-[11px] sm:text-sm">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold text-amber-300 shrink-0">
            <Sparkles className="h-3 w-3" />
            {isDemo ? "Demo Makeover" : "Live Preview"}
          </span>
          <span className="text-slate-300 leading-snug">
            Preview for <strong className="text-white">{businessName}</strong>
            <span className="hidden sm:inline">
              {" "}
              by Emeka Okoli · $450 setup + $49/mo
            </span>
          </span>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`mailto:okoli.emeka11@gmail.com?subject=${encodeURIComponent(
              `Launch preview for ${businessName}`
            )}`}
            className="font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4 whitespace-nowrap"
          >
            Request Tweaks / Launch
          </a>
          <Link
            href="/"
            className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] sm:text-xs font-medium text-slate-200 hover:bg-slate-700 transition whitespace-nowrap"
          >
            <ArrowLeft className="h-3 w-3" />
            Studio
          </Link>
        </div>
      </div>
    </div>
  );
}
