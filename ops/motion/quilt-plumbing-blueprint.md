# Quilt (`quilt.com`) → Red River Plumbing (`Q1`–`Q20` Motion & Graphics Blueprint)

Audited live at Desktop `1440×900` (`0%` → `100%`) by **Agent 2 (Phase 2: Motion & Scroll Forensics)**.

## Design Tokens (Adapted to Austin Limestone + River Slate + Texas Copper)
* **Canvas / Surfaces:** Pure White `#FFFFFF`, Warm Limestone Cream `#FAF6F0`, Ink Black `#0B0D0E`
* **Accents:** Deep River Slate `#144F54` (dispatch bar & frame), Texas Terracotta/Copper `#E05A3A` (bento tile, slab alert, card frames), Clean Water Cyan `#8CE7F5` (bento tile & cold main), Soft Sand `#F4C4A8`, River Mist `#A4DFE7`, Link Teal `#1C7C85`
* **Primary Curve:** `cubic-bezier(0.19, 1, 0.22, 1)` (`ease-out-expo`, `0.6s`)
* **Fonts:** `Fraunces` (`--font-quilt-serif`, editorial authority) + `Plus Jakarta Sans` (`--font-jakarta`) + `Geist Mono` (`--font-geist-mono`)
* **Scroll Engine:** Shared `SmoothScrollEngine` (`Lenis lerp: 0.075`, `lenis.css`, `overflow-x: clip`, synced with `gsap.ticker` + `ScrollTrigger.update`)

## Numbered Motion & Graphic Checklist (`Q1`–`Q20`)

| ID | Element | Behavior |
| :--- | :--- | :--- |
| **Q1** | Sticky Header & Announcement Collapse | `#144F54` Austin Dispatch bar (`44px`) collapses cleanly on scroll past `80px`; white `76px` sticky nav remains locked with wordmark, 4 links, phone link, and solid black pill CTA. |
| **Q2** | Hero Media & Dual Pill Hover | Full-bleed `hero-austin.jpg` with subtle dark lower-left scrim, bottom-left editorial serif H1, dual `rounded-full` pills (`min-w-[200px]`): solid white (`hover:bg-neutral-200`) + outline white (`hover:bg-white/10`). |
| **Q3** | 4-Part Switcher Image Parallax | `16:9` breakout frame with GSAP ScrollTrigger scrub parallax (`scale: 1.1`, `yPercent: -6 → +6`). |
| **Q4** | 4-Part Switcher Tab Crossfade | 4 bottom-center overlaid `56×56px` rounded-lg photo thumbnails with crisp white `2px` active ring; clicking crossfades photo (`0.5s`) and syncs centered caption underneath. |
| **Q5** | Architectural Isometric Cutaway SVG | Right half of `#FAF6F0` cream breakout split card renders 1:1 isometric Austin home pipe cutaway (`1.8px` black walls, extruded black slab, `#D4F3FA` / `#FAD4CC` / `#FF7B5E` zones, pipe routing paths, 3 circular black badges). |
| **Q6** | Inline Link & Arrow Pill CTA | `#1C7C85` underlined highlight link + black outline pill CTA with right-arrow icon (`hover:bg-black/5`). |
| **Q7** | Spotlight Grid Editorial Asymmetry | `lg:col-span-2` heading + `col-span-1` `1:1` coral-framed card row, followed by 2 rows of 3 `rounded-3xl` cards mixing aspect ratios and dark-scrimmed quote cards. |
| **Q8** | Spotlight Card Image Zoom Hover | Inner image wrapper scales `scale-[0.99] group-hover:scale-110 transition-transform duration-[600ms] ease-[cubic-bezier(0.19,1,0.22,1)]`. |
| **Q9** | Spotlight Color Border Frames | Exact alternating rounded-3xl colored outer frames: `#E05A3A`, `#144F54`, `#F4C4A8`, `#A4DFE7`. |
| **Q10** | Verified Review Quote Cards | Dark-scrimmed `rounded-3xl` cards with white serif pull-quotes, 5-star row, and bottom-left verified Austin homeowner badge. |
| **Q11** | Rich Split Box 50/50 Parallax + Kinetic Loop | Zero-gap edge-to-edge 2-col square split: left photo GSAP-scrubs vertically (`-6% → +6%`), right `#E05A3A` square loops `#FFF3D2` kinetic typography. |
| **Q12** | Centered Overline + Dual Pill Section | `DISPATCH & CARE` tracked overline, serif H2, body copy, solid black + outline black pill CTAs. |
| **Q13** | Checkerboard Bento Zero-Gap Grid | 3×2 zero-gap square matrix (`grid-cols-1 md:grid-cols-3 gap-0`) floating over `#FAF6F0` cream `1280px` backdrop. |
| **Q14** | Bento Metric Tile Vertical Lockup | Overline + serif title pinned top, `flex-grow` spacer, serif payoff pinned bottom. |
| **Q15** | Bento Dark Contrast Stat Tile | Center bottom `#0B0D0E` tile with `#E05A3A` overline (`GOOGLE RATING`) + giant `4.9★` numeral + white bottom copy. |
| **Q16** | Bento Photography Alternation | Solid metric tiles strictly alternate with full-bleed `1:1` photography tiles. |
| **Q17** | Texas Standards Minimalist Band | Centered `TEXAS STANDARDS` overline, serif H3, TX `#M-41892` details, outline pill CTA. |
| **Q18** | Breakout Lifestyle + Floating Booking Card | Wide `1280px` Austin home photo paired with floating `#FAF6F0` urgency + address Preview Mode booking card. |
| **Q19** | Dark Split Footer Callback Form | `#0B0D0E` footer with left callback form (`bg-[#26282A]` rounded inputs + white pill `Request Callback` button working in Preview Mode). |
| **Q20** | Footer 3-Col Directory & Back to Top | `SERVICES`, `AUSTIN AREAS`, `NEED HELP?` columns, hairline bottom bar, TX `#M-41892`, and Lenis `Back to top ↑` glide. |
