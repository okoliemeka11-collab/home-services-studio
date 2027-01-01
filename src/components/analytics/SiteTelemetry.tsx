"use client";

import { useEffect } from "react";

interface SiteTelemetryProps {
  slug: string;
  businessName: string;
  isDemo?: boolean;
}

function sendTrack(payload: Record<string, unknown>) {
  const data = JSON.stringify(payload);
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([data], { type: "application/json" });
      if (navigator.sendBeacon("/api/track", blob)) return;
    }
  } catch {
    // fall through to fetch
  }
  try {
    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: data,
      keepalive: true,
    });
  } catch {
    // ignore network errors
  }
}

export function SiteTelemetry({
  slug,
  businessName,
  isDemo = false,
}: SiteTelemetryProps) {
  useEffect(() => {
    const path = typeof window !== "undefined" ? window.location.pathname : "";
    try {
      const key = `fw_pv_${slug}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        sendTrack({
          event: "preview_view",
          slug,
          businessName,
          isDemo,
          path,
        });
      }
    } catch {
      sendTrack({
        event: "preview_view",
        slug,
        businessName,
        isDemo,
        path,
      });
    }

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest?.('a[href^="tel:"]');
      if (!anchor) return;
      sendTrack({
        event: "call_click",
        slug,
        businessName,
        isDemo,
        path: window.location.pathname,
      });
    };

    document.addEventListener("click", onClick, { passive: true });
    return () => document.removeEventListener("click", onClick);
  }, [slug, businessName, isDemo]);

  return null;
}
