# Fieldward Flagship Blueprint: 100% Faithful `squareup.com/us/en` Forensics

> Scouted by **Agent 2 (Reference Scout)** under Emeka's **0.5-Second First-Impression Rule** and **5 Gold-Standard Taste Benchmarks (`shopify.com`, `revolut.com`, `whop.com`, `stripe.com`, `quilt.com`)** without using those 5 directly. **ONE single winner** (`https://squareup.com/us/en`, scored **`93/100`**), cloned **100% faithfully** into **Fieldward** with **Editorial Obsidian & Signal Cobalt** (`#F7F6F2`, `#FFFFFF`, `#0E1116`, `#525866`, `#E4E2DC`, `#2546F0`, `#C8F31D`).

---

## 1. Phase 1 Scoring Summary (Desktop `1440x900`)

| Candidate | Wow (30) | Motion/Video (25) | Fieldward Fit (25) | Conversion (20) | Total | Verdict |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **`squareup.com/us/en`** | 28 | 23 | 24 | 18 | **93/100** | **WINNER**: Full-bleed street-level local-business video hero, centered 2-line display H1, crisp white + blue pill CTAs, light-to-dark polarity flip, 4-panel industry expander, `$49/mo` hairline pricing, and mechanic closing card |
| `mercury.com` | 24 | 17 | 19 | 18 | 78/100 | Strong inline email capture, zero hero `<video>`, dark SaaS radial glow leans fintech over US trades |
| `squarespace.com` | 23 | 21 | 17 | 15 | 76/100 | Rich video showcase, but studio-portrait/editorial-serif framing feels boutique creative over urgent contractor leads |

---

## 2. Exact Section Architecture (`S1..S8`)

1. **`S1` Full-Bleed Video Hero (`min-h-[100svh]`, edge-to-edge `0px` radius):**
   - `VIDEO_SLOT_1`: `/videos/roofing-hero.mp4` (`poster="/previews/demo-roofing-hero.jpg"`, `autoPlay muted loop playsInline preload="auto"`), rich dark gradient scrim.
   - Centered 2-line white display H1 (`"Local crew to market leader."` / `"Make it big on your block."`).
   - Dual centered pill CTAs (`min-h-[50px]`): white pill `Get Free Preview` + solid `#2546F0` pill `See Live Demos`.
   - Bottom edge (`M2`): infinite monochrome white marquee strip (`RED RIVER PLUMBING`, `SUMMIT AIR & HEATING`, `FRONT RANGE ROOFING`, `48-HOUR LAUNCH`, `1-TAP CALL BAR`, `$450 FLAT SETUP`, `100% DOMAIN CONTROL`).
2. **`S2` Asymmetric Feature Duo (`#FFFFFF` ground, two `rounded-[24px]` `#F7F6F2` cards):**
   - Left card (`Preview-First Redesign`, Squaremates mirror): eyebrow, bold H2, 2 underlined links, oversized sweeping Electric Cobalt `#2546F0` background script wordmark behind 3 floating mobile/trade UI cards.
   - Right card (`48-Hour Launch`, Kiosk mirror): eyebrow, bold H2, 2 underlined links, shadowed mobile frame showing real residential HVAC visual + floating `Inspect live demo` pill linking to `/preview/demo-plumbing`.
3. **`S3` Horizontal Video-Card Carousel (`#FFFFFF`, `M4`):**
   - Centered mono eyebrow (`LIVE TRADE BUILDS`), bold H2 (`Smooth mobile conversion, every time`), subhead, underlined `Request your free preview` button, right-aligned `←` / `→` buttons (`44x44px`).
   - 6 overflowing `#F7F6F2` `rounded-[20px]` cards (3 visible + 4th peeking right on desktop), using real trade videos (`plumbing-hero.mp4`, `roofing-hero.mp4`) and matched US trade photos (`card-residential-trades.jpg`, `card-commercial-trades.jpg`, `hero-tech-van.jpg`, `s5-roofing-crew.jpg`). Zero off-topic stock videos.
4. **`S4` 40/60 Ruled Accordion + Dynamic Floating UI Photo (`#FFFFFF`, `M5`):**
   - Left `40%`: tracked eyebrow (`CONVERSION ENGINE`), bold H2 (`See your whole local presence click into place`), 5-row hairline-ruled CSS Grid accordion (`+` / `−`).
   - Right `60%`: tall `rounded-[24px]` `/fieldward/s4-trade-dispatch.jpg` with dynamic floating `#FFFFFF` UI card that updates live when each row is clicked.
5. **`S5` Polarity Flip to Carbon Ink `#0E1116` + 4-Panel Expanding Strip (`M6`):**
   - Centered eyebrow (`BUILT FOR EVERY TRADE`) + white H2 (`Keep your trucks booked year-round`).
   - 4 expanding trade panels (`Plumbing`, `HVAC`, `Roofing`, `Commercial`). Active panel expands wide (`lg:flex-[3.4]`) with dark scrim, `#C8F31D` Signal Lime eyebrow chip, large white stat (`+8.4%`, `48 hrs`, `53%`, `100%`), trade caption, and underlined link.
6. **`S6` Dark Hairline-Ruled 3-Column Pricing (`#0E1116`):**
   - Centered eyebrow (`PRICING`), white H2 (`Simple plans built to pay for themselves`), 1-line subhead (`Every plan starts with a $0 live preview on your phone in 48 hours...`).
   - 3 open hairline-ruled columns (`border-white/15`, zero boxed cards, universal `"Get Free Preview"` CTAs): `Essential` (`~~$695~~ $450` Founding Rate `5/mo` + `$49/mo` locked for life), `Growth Dispatcher` (`$995` + `$129/mo` or `$1,290/yr`, `MOST POPULAR` `#C8F31D` badge), and `Fleet & Multi-Trade` (`$2,495` + `$199/mo` optional or `$1,990/yr`).
   - Bottom Square-native 3-column hairline strip sharing the exact grid lines: `01 · $0 Preview Promise`, `02 · 1-Job Payback Math`, and `03 · Ownership & Speed Guarantee` (48-hr launch + 90+ mobile speed or 2 months free).
7. **`S7` Centered Dark-Scrimmed Trade Closer Card (`#0E1116`):**
   - Centered `max-w-[580px]` `rounded-[24px]` photo card (`/fieldward/s7-trade-closer.jpg`) with bold 2-line white H2 (`Make your next move`) and dual pill CTAs (`Get Free Preview` white pill + `Ready? Pay $450` `#2546F0` pill).
8. **`S8` Inline Preview Capture + Obsidian 5-Column Footer (`#0E1116`):**
   - Centered H2 (`Get your free mobile preview`), single-line rounded input + `#2546F0` `Get Started` pill.
   - 5 link columns (`Trades`, `Live Demos`, `Platform`, `Pricing`, `Company`), locale + social icons, `© 2026 Fieldward`, `/privacy`, `/terms`, `Back to top`.

---

## 3. Header Morph (`M1`) & Motion Spec (`M1..M7`)
- **M1:** Fixed `72px` header morphs from transparent white-text overlay over `S1` hero video (`y < 520px`) to solid `#FFFFFF/95` bar (`y >= 520px`) with dark `FieldwardLogo` left and 2 right pill CTAs (`Get Free Preview` + `Ready? Pay $450`).
- **M2:** Infinite horizontal monochrome trust marquee along hero bottom edge.
- **M3:** Floating mobile preview pill on `S2` right card opens live demo route.
- **M4:** Smooth horizontal scroll/button carousel across 6 trade showcase cards.
- **M5:** 5-row CSS Grid accordion (`grid-rows-[1fr]` / `grid-rows-[0fr]`) swaps floating white UI card on `S4` lifestyle photo.
- **M6:** 4-panel horizontal flex-expanding trade switcher (`lg:flex-[3.4]` active vs `lg:flex-[1]` inactive).
- **M7:** Full light-to-dark polarity shift (`S1` dark video -> `S2-S4` `#FFFFFF`/`#F7F6F2` -> `S5-S8` `#0E1116`) powered by smooth Lenis scroll inertia (`SmoothScrollEngine`).

---

## 4. Fieldward Editorial Obsidian & Signal Cobalt Swap
| Role | Square Original | Fieldward Swap |
| :--- | :--- | :--- |
| Neutral Canvas (60%) | `#FFFFFF` / `#F5F5F4` | `#FFFFFF` / `#F7F6F2` (Warm Alabaster) |
| Structure & Dark Polarity (30%) | `#000000` | `#0E1116` (Carbon Ink) |
| Body Copy | `#525252` | `#525866` (Slate Body) |
| Hairline Border | `#E5E5E5` | `#E4E2DC` (Warm Hairline) |
| Primary CTA (10%) | `#006AFF` | `#2546F0` (Electric Cobalt, hover `#1B35C9`) |
| Dark-Surface Pulse (`< 2%`) | None | `#C8F31D` (Signal Lime, dark surfaces only) |
