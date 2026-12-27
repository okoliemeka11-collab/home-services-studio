"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScrollEngine({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Always initialize silky Lenis inertia synced to GSAP ScrollTrigger (matches studiodado.com)
    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      touchMultiplier: 1.15,
    });

    window.__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    // Refresh triggers after layout & webfonts settle
    const refreshId = setTimeout(() => {
      ScrollTrigger.refresh(true);
    }, 300);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh(true));
    }

    // Intercept same-page hash anchor clicks so Lenis smoothly glides to them
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest(
        "a[href^='#']"
      ) as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      if (hash === "#top") {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 0.9 });
        return;
      }
      const el = document.querySelector(hash) as HTMLElement | null;
      if (el) {
        e.preventDefault();
        const header = document.querySelector("header");
        const headerH = header ? header.getBoundingClientRect().height : 0;
        const scrollMt = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        const dynamicOffset = -Math.max(headerH + 16, scrollMt, 88);
        lenis.scrollTo(el, { offset: dynamicOffset, duration: 0.9 });
      }
    };
    document.addEventListener("click", handleAnchorClick);

    return () => {
      clearTimeout(refreshId);
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
    };
  }, []);

  return <>{children}</>;
}
