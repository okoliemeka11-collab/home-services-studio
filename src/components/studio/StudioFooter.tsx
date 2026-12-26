"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { EmekaMonogram } from "@/components/studio/ArchitecturalHeader";

export function StudioFooter() {
  const [timeStr, setTimeStr] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "America/Chicago",
        })
      );
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="bg-[#221D19] text-[#DFD7CE] border-t border-white/10 py-14 sm:py-16">
      <div className="px-5 sm:px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 items-start text-[13px] leading-[1.6]">
        <div>
          <Link
            href="/"
            className="font-medium text-[#FAF9F6] hover:opacity-75 transition-opacity"
          >
            Emeka Okoli
          </Link>
          <p className="text-[12px] text-[#C8BEB3] mt-1">
            Websites for US Home Services
          </p>
        </div>

        <div className="hidden lg:flex items-start text-[#FAF9F6]">
          <EmekaMonogram className="w-[22px] h-[22px]" />
        </div>

        <nav className="flex flex-col items-start gap-1">
          <a href="#makeovers" className="hover:text-[#FAF9F6] transition-colors">
            Makeovers
          </a>
          <a href="#approach" className="hover:text-[#FAF9F6] transition-colors">
            Approach
          </a>
          <a href="#pricing" className="hover:text-[#FAF9F6] transition-colors">
            Pricing
          </a>
        </nav>

        <div className="flex flex-col items-start gap-1">
          <a
            href="mailto:okoli.emeka11@gmail.com"
            className="text-[#FAF9F6] hover:text-[#E2BC9D] transition-colors"
          >
            okoli.emeka11@gmail.com
          </a>
          <span className="font-mono text-[11px] tabular-nums text-[#C8BEB3]">
            US Central · {timeStr || "—"}
          </span>
        </div>

        <div className="lg:text-right text-[12px] text-[#C8BEB3]">
          <p>© {new Date().getFullYear()} Emeka Okoli</p>
          <p className="mt-1">100% Async · No Lock-In</p>
        </div>
      </div>
    </footer>
  );
}
