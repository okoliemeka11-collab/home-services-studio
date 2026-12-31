# Red River Plumbing & Drain (Plumbing V2) Blueprint: 100% Faithful `moen.com` Clone

> Scouted by **Agent 2 (Plumbing Reference Scout)**: `moen.com` (**`86/100`**) beat `gusto.com` (`74/100`, HR/payroll SaaS feel) and `kohler.com/en` (`62/100`, repetitive dark hotel banners + 9-item mega-menu). Skipped `basepowercompany.com` (Cloudflare bot check).

## Color & Typography Swap (Austin Plumbing Authority)
- **Canvas:** Warm Ivory `#FAF8F5` & Optical White `#FFFFFF`.
- **Primary Brand Ink / Solid Pills:** Deep Navy `#0E2439`.
- **Accent / Hero Pill / Rule:** Warm Brass `#C87A19` (hover `#A86411`).
- **Secondary Soft Tint:** Soft Sand `#EFE9DF`.
- **Display Serif:** `Cormorant Garamond` (`--font-cormorant`).
- **Body Sans:** `Plus Jakarta Sans` (`--font-jakarta`).
- **Video Slots:** `0` (100% crisp real commercial plumbing photography, zero hero-video bias).

## Exact Section Architecture (`S1..S6` + `Footer`)
1. **`S1` Dual-Tier Sticky White Header + Full-Bleed Architectural Hero (`h=660px`):**
   - Top utility strip (`36px`): `24/7 Emergency Dispatch`, `TX Master Plumber #M-41892`, right `(512) 555-0194` 1-tap `tel:`.
   - Main sticky nav (`64px`): `Red River` bold uppercase wordmark left, 4 clean links (`Services`, `Reviews`, `Service Areas`, `Guarantees`), right solid `#0E2439` `Request Estimate` pill.
   - Hero (`660px`): Full-bleed `/demos/plumbing/plumb-hero.jpg` with subtle dark bottom scrim, bottom-left editorial serif H1, bottom-right concise subcopy + full-pill Warm Brass `#C87A19` CTA (`Get Flat-Rate Estimate`).
2. **`S2` Portrait Service Category Carousel (`M2`):** Horizontal 4-card portrait strip (`Emergency Leaks`, `Water Heaters`, `Drain Cleaning`, `Fixture Upgrades`) with full-bleed real photos, rounded `12px` corners, white bottom-left titles + circular arrow badges.
3. **`S3` 50/50 Editorial Split Banner ("Upfront Pricing Before We Start"):** Rounded `16px` split container: Left Soft Sand `#EFE9DF` panel with centered serif H2, 2-line copy, and solid `#0E2439` pill CTA; Right editorial lifestyle photo with layered square inset frame.
4. **`S4` Horizontal Project & Review Showcase + Dual CTA Band:** Clean cards pairing real editorial photos (`plumb-water-heater.jpg`, `plumb-bath-remodel.jpg`, `plumb-kitchen-sink.jpg`) with Austin homeowner reviews (`Hannah M.`, `David R.`, `Tanya K.`) and dual `#0E2439` pill CTAs below.
5. **`S5` "The Red River Difference" 3x2 Frosted Trust Grid:** Full-bleed architectural water/fixture photo backdrop with `3x2` semi-opaque white cards (`rgba(255,255,255,0.92)`, `12px` radius): `14 Years in Austin`, `4.9 Stars · 312 Reviews`, `No Surprise Hourly Billing`, `Shoe Covers & Cleanup`, `Local Master Plumbers`, `2-Year Parts & Labor Warranty`.
6. **`S6` Interactive Dispatch / Estimate Form + Austin Service Area Swatch Switcher (`M3`):** Clean `12px` rounded cards allowing homeowners to toggle between `Emergency Repair`, `Tankless Water Heater`, and `Drain & Camera Check` to preview turnaround/pricing notes dynamically, alongside the working inline-validated estimate form (`role="alert"` + reset state).
7. **`Footer` (`4px` Brass-to-Navy Top Gradient Rule):** Soft `#EFE9DF` canvas, left brand + `(512) 555-0194` + email pill, right 2 clean link columns (`Services` & `Greater Austin`), copyright + `TX Master Plumber #M-41892`.
