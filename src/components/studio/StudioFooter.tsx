"use client";

import { useEffect, useState } from "react";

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
    <footer className="px-4 sm:px-6 pt-28 sm:pt-36 pb-6 text-[12px] leading-4 text-[#5C6560]">
      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-x-6 gap-y-3 border-t border-[#E6E1D8] pt-5">
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#makeovers"
            className="hover:text-[#141C18] transition-colors"
          >
            Makeovers
          </a>
          <a href="#offer" className="hover:text-[#141C18] transition-colors">
            Process
          </a>
          <a href="#pricing" className="hover:text-[#141C18] transition-colors">
            Pricing
          </a>
          <a
            href="mailto:okoli.emeka11@gmail.com"
            className="hover:text-[#141C18] transition-colors"
          >
            okoli.emeka11@gmail.com
          </a>
        </div>

        <div className="flex items-center gap-4">
          <span>© {new Date().getFullYear()} Emeka Okoli</span>
          <span className="font-mono tabular-nums text-[#141C18]">
            US Central {timeStr || "—"}
          </span>
        </div>
      </div>
    </footer>
  );
}
