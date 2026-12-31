# Summit Air & Heating (HVAC V2) Blueprint: 100% Faithful `mill.com` Clone

> Scouted by **Agent 2 (HVAC Reference Scout)**: `mill.com` (**`92/100`**) beat `eightsleep.com` (`75/100`, moody nocturnal aesthetic + aggressive popup quiz) and `dandelionenergy.com` (`56/100`, cold B2B homebuilder blocks, no hero CTA).

## Color & Typography Swap (Phoenix Desert Comfort)
- **Promo Bar (`52px`):** Terracotta `#C85A2B` with `#FFFFFF` crisp text (same-day AC dispatch line).
- **Canvas:** Warm Sand `#F8F6F1` & Optical White `#FFFFFF`.
- **Primary Accent / Dark Band:** Desert Pine `#0F2D27` (pill CTAs, highlight metrics, dark pre-footer band).
- **Ink:** Deep Espresso `#1E1713` headlines, warm muted `#5C524C` body.
- **Display Serif:** `Fraunces` (`--font-quilt-serif`, loaded variable in `layout.tsx`).
- **Body Sans:** `Plus Jakarta Sans` (`--font-jakarta`).

## Exact Section Architecture (`S1..S8`)
1. **`S1` Full-Bleed 3-Column Triptych Hero (`min-h-[760px]`):** 3 bright real editorial photos on desktop (1 crisp crop on mobile), dark subtle scrim, centered serif H1 + 1-line subhead + dual pill CTAs (`Get Free Quote` solid `#0F2D27` + `See Services` translucent white-bordered pill).
2. **`S2` Trust / Certification Strip:** Monochrome horizontal bar (`AZ ROC #319842`, `NATE CERTIFIED`, `REPAIR-FIRST`, `0% APR FINANCING`, `4.9 GOOGLE RATING`).
3. **`S3` 4-Step Numbered Process Carousel (`M1`):** Horizontal numbered cards (`1` to `4`) with circular floating `>` arrow button.
4. **`S4` Oversized Impact Stat + Lifestyle Image w/ Overlapping Card + 3-Col Guarantee Bar:** Mixed-color serif metric (`418+ five-star Phoenix homeowners`), wide bright sunlit interior image (`hvac-hero.jpg`), bottom-overlapping white rounded card (`Same-Day AC Repair` + `Request service` pill), 3-column guarantee bar (`Repair-First Honesty`, `2-Hour Windows`, `100% Comfort Guarantee`).
5. **`S5` Full-Bleed Lifestyle Banner (`Summit Maintenance Club`):** Edge-to-edge sunny Phoenix exterior/tech photography (`hvac-home-exterior.jpg`) with bottom-left white overlay copy + pill CTA.
6. **`S6` 3-Column Equal Vertical Use-Case Cards:** `Same-Day AC Repair`, `High-Efficiency Heat Pumps`, `Ductless Mini-Splits` using real editorial photos (`real-hvac-tech.jpg`, `hvac-thermostat-interior.jpg`, `hvac-hero.jpg`).
7. **`S7` Asymmetric Social Proof Bento Grid:** Dark award/license card, clean white `4.9` Rating Card (`418 Google Reviews`, 5 stars), and all 3 authentic customer review cards from `demo-hvac.ts`.
8. **`S8` Dark Pine Pre-Footer Quote Capture Band (`#0F2D27`) + Minimal 4-Col Warm Footer:** 50/50 split with inline pill quote/callback intake form (`role="alert"` validation + reset state) + clean 4-column footer.
