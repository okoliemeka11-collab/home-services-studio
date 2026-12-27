# Studio DADO (`studiodado.com`) — Complete M1–M18 Motion & Graphics Blueprint

Audited live at Desktop `1440×900` from `0%` to `100%` by **Agent 2 (Phase 2: Motion & Scroll Forensics)**.

## Scroll Engine Architecture
* **Smooth Scroll:** `Lenis` (`lerp: 0.075`, `wheelMultiplier: 0.9`, `smoothWheel: true`, `lenis/dist/lenis.css`, `overflow-x: clip`)
* **Animation & Scrubbing:** `gsap` + `ScrollTrigger` synced directly to `lenis.on("scroll", ScrollTrigger.update)` and `gsap.ticker` with `lagSmoothing(0)`.

## Numbered Motion & Graphic Checklist (`M1`–`M18`)

| ID | Element | Exact Motion / Graphic Behavior | Timing / Trigger |
| :--- | :--- | :--- | :--- |
| **M1** | Curtain Preloader | `#2B2520` full-screen curtain + centered white `EO` monogram (`perspective: 800px`), exits via upward `clip-path: inset(0% 0% 0% 0%) → inset(0% 0% 100% 0%)` wipe | ~0.85s once on initial visit, `expo.inOut` |
| **M2** | Hero Mid-Bar Hairline | `1px` white translucent rule above mid-hero 3-col bar drawing left→right (`scaleX: 0 → 1`) | Triggered once post-curtain |
| **M3** | Hero Split-Line Reveals | Mid-hero copy + monumental `BUILT TO WIN / THE CALL` slide up from `yPercent: 105 → 0` inside `overflow-clip` masks | Staggered once post-curtain |
| **M4** | Hero Background Reel | Full-bleed crossfading architectural photography over dark espresso scrim (`01 / 02` progress bar) | Continuous ambient cycle |
| **M5** | Hero Scroll Parallax | Outer hero content drifts `yPercent: 0 → 20` & `.js-hero-media` shifts `yPercent: 0 → 22` + `scale: 1.0 → 1.1` as Section 1 glides over it | Scrub-linked 1:1 with Lenis |
| **M6** | Smart Fixed Header | Transparent/white over hero; opaque `#FFFFFF` + hairline border past `520px`; hides `-translate-y-full` scrolling DOWN past `160px`, slides back `translate-y-0` scrolling UP | Scroll threshold + direction |
| **M7** | Nav Dot-Menu Tracking | Hovering a header nav item keeps it `opacity: 1` with animated `•` dot while dimming sibling nav links to `opacity: 0.45` | Instant CSS hover |
| **M8** | Dual-Arrow `.uline` CTA | 2 arrows swap (`-100%→0`, label shifts right, `0→+100%`) + bottom underline wipes in `origin-left` and exits `origin-right` | `0.5s` arrows / `0.65s` rule |
| **M9** | Section Split-Line Reveals | All major headings (`EditorialApproach`, `BentoShowcase`, `PricingPaybackBand`, `WordmarkInterlude`) slide up cleanly from `overflow-clip` masks (`fastScrollEnd: true`) | Trigger-once on viewport entry |
| **M10** | Media Scrub Parallax | Every photo frame uses `overflow-hidden` wrapper + oversized inner `h-[120%] -top-[10%]` scrubbing `yPercent: -10 → +10` | Continuous scrub-linked |
| **M11** | Image Soft Reveal | Content photos softly settle (`opacity` / smooth decode) with zero layout shift | On intersection |
| **M12** | Floating Inset 3:2 Frame | Section 1 right-side compact `3:2` editorial photo floating above horizontal hairline with `.js-parallax` drift | Continuous scrub-linked |
| **M13** | Staggered Bento Hover Zoom | 4-card asymmetric mosaic with flush desktop bottom edge + weighted `1s` `group-hover:scale-[1.02]` inner zoom | Hover `duration-1000` |
| **M14** | Secondary Card Scale | Consistent `1s` slow hover scale on secondary editorial cards & links | Hover `duration-1000` |
| **M15** | Monumental Wordmark Interlude | Giant edge-to-edge display serif `EMEKA` (left) / `OKOLI` (right) on crisp `#FFFFFF`, followed by `1px` full-bleed rule | Split-line reveal |
| **M16** | B&W Studio Craft Split | Left grayscale portrait inside `ParallaxFrame` (`-10% → +10%`) + right partnership copy + oversized `DualArrowLink` | Scrub parallax + line reveal |
| **M17** | Footer Curtain Parallax | Espresso footer sits *beneath* `z-10` main sheet and scrubs `y: -120 → 0` as the bottom exits | Scrub-linked final band |
| **M18** | Back-to-Top Lenis Return | Clicking `Back to top ↑` triggers `window.__lenis.scrollTo(0, { duration: 1.5 })` smoothly back to hero | Weighted `1.5s` ease |
