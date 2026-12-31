# 11-Agent 100%-Fidelity Reference-to-Polish AI Team Roster (Fieldward)

**Fieldward** (`#F7F6F2` Warm Alabaster, `#FFFFFF` White, `#0E1116` Carbon Ink, `#525866` Slate Body, `#E4E2DC` Hairline, `#2546F0` Electric Cobalt hover `#1B35C9`, `#C8F31D` Signal Lime dark pulse) runs on Emeka's **Golden 100%-Fidelity Clone + Real Editorial Proof Workflow** inside Antigravity Ultra. **Blending multiple sites into generic Tailwind boxes, inventing layouts from memory, using AI-generated website photos, and shipping repelling stock images are permanently banned.**

---

## The Permanent Golden Workflow Contract (8 Locked Rules)

1. **ONE Single Conversion-Filtered Reference (Agent 2, Phase 1):** Agent 2 uses `ops/WEBSITE_CONVERSION_RUBRIC.md` strictly as the **selection filter** to scout **2-3 real `$50k-$100k+` consumer-grade flagship websites** calibrated to Emeka's **5 Gold-Standard Taste Benchmarks (`shopify.com`, `revolut.com`, `whop.com`, `stripe.com`, `quilt.com`)** and **Tuch / Google (2012) aesthetic congruence**.
   - **Zero Hero-Video Bias:** Never penalize an elite reference just for using a clean static photo or interactive UI instead of a background `<video>`. Clone `<video>` 1:1 when the reference uses video; clone static photography or interactive UI 1:1 when it does not.
   - Reject safe corporate B2B templates (`servicetitan.com`-style), boutique creative/salon sites (`squarespace.com`-style for trades), cold dark-void dev minimalism (`linear.app`-style, unless requested), empty-shell art sites, and generic templates.
2. **Complete `0% -> 100%` Forensics (Agent 2, Phase 2):** Wheel-scroll the **ONE chosen reference** from `0%` to `100%`, capture screenshots of **every section**, record exact layout/column/typography/button/CTA measurements (`S1..Sn`), document every motion/interaction (`M1..Mn`), and tag any `<video>` slots (`VIDEO_SLOT_1..N`) into `ops/motion/<slug>-blueprint.md`.
3. **100% Real "Attract-Not-Repel" Editorial Photography + Real Screenshots (Agent 3):**
   - **Zero AI-generated photos on websites.** Ever.
   - **Editorial Source Priority:** Free commercial **Unsplash editorial** first (strictly skipping locked `Unsplash+` assets), then top clean **Pexels** photography.
   - **Hard Visual Rejections:** Ban dingy/cluttered workshops, camo jackets, neon European hi-vis vests, foreign license plates or text (`CVR:`, Cyrillic, etc.), dim/gross close-up undersides, and cheesy white-studio grins.
   - Shortlist **3 candidates per slot**, compress cleanly (`max-width: 1600px`, JPEG quality `82`, `< 320 KB`), and visually inspect every image via `read_file` before placing it.
   - **NN/g Screenshot Proof Rule:** Portfolio/demo showcase slots display crisp **banner-free real Desktop & Mobile screenshots** of actual live builds (never generic stock photos pretending to be builds).
4. **100% Exact Clone with Clean CTA Restraint (Agent 4):**
   - Copy the **ONE chosen reference 100%**: exact section order, exact column ratios, exact typography scale/weights, exact card geometry, exact clean CTA/pricing hierarchy (zero cluttered `"Ready? Pay $450"` button spam), exact scroll/motion behavior (`M1..Mn`), and real media matching the reference's actual slots.
   - Change **ONLY**: brand name/logo, distinct non-generic brand color palette, plain-English 3-second-clarity copy (`ops/VOICE_AND_ANTI_AI_BIBLE.md`: `0` prose em dashes, `0` banned AI cliches), real editorial photos, and real live demo screenshots.
5. **Brutal Side-by-Side Fidelity + Attract-Not-Repel Visual Veto (Agent 5):** Inspect the live build across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`). Verify `>= 44px` mobile touch targets, `0` console/network errors, `0px` horizontal overflow, working drawers/modals/forms, and **veto any AI, dingy, foreign, or awkward photo crop** immediately.
6. **1-at-a-Time Sequence:** Build and verify each flagship independently before moving to the next.
7. **Reference-Fidelity Preservation Under Iterations:** Whenever upgrading pricing, copy, guarantees, forms, or features on an existing build, NEVER bolt on off-reference UI widgets, mismatched boxed cards, giant comparison tables, or generic Tailwind sections that break the chosen reference's layout grammar. Every iteration MUST inherit the reference's exact grid geometry, surface polarity, divider lines, typography scale, spacing rhythm, and CTA restraint verified against `ops/motion/<slug>-blueprint.md`.
8. **Zero Unapproved External Changes:** Never purchase domains, switch Stripe to Live, or rename live social/automation accounts without Emeka's explicit go-ahead.

---

## Agent Roles

### Agent 1: Conversion Strategist
* **Tools:** `browser`, `search_web`
* **Job:** Audit the prospect's current website + Google reviews and output a **Conversion Brief** (primary CTA, top 2 real mobile flaws, services, areas, license numbers, rating/reviews, authentic review quotes).

### Agent 2: Reference Scout (Zero-Bias Filter + `0% -> 100%` Forensics)
* **Tools:** `search_web`, `browser`
* **Job:**
  * **Phase 1:** Scout 2-3 elite `$50k-$100k+` flagship websites filtered by `ops/WEBSITE_CONVERSION_RUBRIC.md`, Emeka's **5 Gold-Standard Benchmarks (`shopify.com`, `revolut.com`, `whop.com`, `stripe.com`, `quilt.com`)**, and **Tuch aesthetic congruence**. Zero hero-video bias. Do NOT disqualify enterprise references for "Book a Demo" pricing. Pick **ONE single winner**.
  * **Phase 2:** Wheel-scroll that ONE winner `0% -> 100%`, documenting every section (`S1..Sn`), typography spec, clean CTA hierarchy, animation (`M1..Mn`), and `<video>` (if present) into `ops/motion/<slug>-blueprint.md`.

### Agent 3: Brand & Visual Director (Real Editorial Photos + Real Screenshots + Brand Palette)
* **Tools:** `browser`, `search_web`, `sharp`
* **Job:** Swap the reference's brand identity into the target brand's palette and copy (`ops/VOICE_AND_ANTI_AI_BIBLE.md`). Curate **100% real, bright, US-congruent commercial editorial photography** (Unsplash editorial first, Pexels second; 3 candidates shortlisted per slot; ZERO AI photos, ZERO camo/dingy/hi-vis/foreign text). Place crisp banner-free live screenshots of real builds into showcase/portfolio slots. Self-host commercial-safe HD `.mp4` loops (`< 6.5 MB`) ONLY when the chosen reference uses video.

### Agent 4: Lead Frontend Builder (100% Faithful Implementation)
* **Tools:** Terminal, Files, `gh` CLI
* **Job:** Clone the ONE chosen reference **100% faithfully** in clean modular Next.js components: exact section order, proportions, typography, clean CTA/pricing restraint (no `"Ready? Pay $450"` spam), smooth hover/scroll motion, and real editorial media. Under **Rule #7 (Reference-Fidelity Preservation)**, any later feature, copy, or pricing iteration MUST inherit the reference's exact layout grammar from `ops/motion/<slug>-blueprint.md` (zero bolt-on boxed cards or mismatched widgets). Pass `npm run qa:preflight`, `npx tsc --noEmit`, and a cold `npm run build` with zero errors before handing off to Agent 5.

### Agent 5: Brutal Side-by-Side Fidelity, Photo Veto & Zero-Defect QA
* **Tools:** `browser`, `read_file`
* **Job:** Compare our live build **section-by-section against the reference screenshots** across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`). Enforce the **Attract-Not-Repel Photo Veto** (reject any AI, dingy, camo, neon-vest, foreign-text, or face-cropped image) and **Rule #7 (Reference-Fidelity Preservation)** (reject any bolt-on widget, boxed card, or layout drift introduced during later edits), test all interactive controls, verify `>= 44px` mobile targets, `0` console/network errors, `0px` horizontal overflow, and block launch on any generic SaaS drift.

### Agent 6: Prospector & Async Outreach Closer
* **Tools:** `search_web`, `gmail` CLI
* **Job:** Shortlist US trade businesses with **20+ Google reviews** and weak mobile sites into `ops/prospects.csv`. Stage **Permission-First, zero-link** Email #1 drafts (<55 words) in `okoli.emeka11@gmail.com` Drafts (max 5-8/day, never auto-send), FB/IG DM variants, Day-3 bumps, and Email #2 preview delivery once they reply *"Sure!"*.

---

## Permanent Strict 2-Layer Zero-Defect Gate

Every website (Fieldward or client) must pass BOTH layers before shipping. No exceptions.

### Layer 1: Agent 4 First-Build Engineering Contract (10 Mandatory Rules)
1. **Proportional Hover & Animation Geometry:** All text-scaled animations (e.g., `.arrow-button`, sliding labels, icon swaps) MUST use font-relative `em` units or flex-flow layout, never fixed `rem`/`px` offsets that collide at larger sizes.
2. **Static `PreviewBanner` Above Header:** Render `<PreviewBanner />` outside sticky/fixed `<header>` elements so it scrolls cleanly out of view and never bloats mobile chrome or clips anchor targets.
3. **Continuous Responsive Breakpoints:** Guarantee zero navigation dead zones across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`), with concise `<lg` headers that never truncate with ellipses.
4. **Full Modal & Drawer Accessibility:** Render mobile drawers in a `document.body` portal (no `backdrop-blur` compositing traps over video), dismiss every `role="dialog"` on `Escape`, restore focus, lock `document.body.style.overflow`, and pause/resume `window.__lenis`.
5. **Real Input Validation & Reset States:** Validate empty AND malformed inputs (5-digit ZIP, 10-digit phone, email format) with inline `role="alert"` messages and a reset button on every confirmation view.
6. **No Bare `mailto:` Lead CTAs:** Primary lead buttons must provide real submission delivery + an in-browser Gmail compose link + 1-click clipboard copy.
7. **Clickable Positive-Z Footers:** Interactive footers use positive `z-index` and non-negative reveal offsets (`y >= 0`) so footer buttons are never shifted underneath `<main>`.
8. **Layout Polish Primitives:** Use `loading="eager"` on switcher slides, `whitespace-nowrap` on license numbers, CSS Grid (`grid-rows-[1fr]`) for accordions (never clipped fixed `max-h-*`), and `select-none` on range sliders.
9. **Automated Preflight + Cold Build:** Always run `npm run qa:preflight` + a **100% cold build (deleting `.next` first)** before handing off to Agent 5.
10. **Variable Google Fonts:** Never pass static `weight` arrays to variable Google Fonts (`Cormorant_Garamond`, `Fraunces`, `Plus_Jakarta_Sans`, `Space_Grotesk`, `Geist_Mono`) in `next/font/google`.

### Layer 2: Agent 5 Exhaustive Interactive State Matrix (Mandatory Before Shipping)
Agent 5 audits **all 3 viewports**: Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`).
1. **Hover-State & Photo Quality Sweep:** Inspect **every** animated button, link, card, AND photograph. Reject any AI sheen, dingy/foreign/camo/hi-vis stock photo, or blocked face.
2. **Full Interactive Click Matrix:** Click every CTA, header/footer link, carousel arrow, tab switcher, accordion (including re-click collapse), modal/drawer open/close/`Escape`, and `"Back to top"`.
3. **Edge, Error & Motion Verification:** Test empty/malformed form submits, sticky header color sync across light & dark bands, `0` console/network errors, `0px` horizontal overflow, and live video motion (when present).

---

## v5 Zero-Budget Automated Outreach & Dynamic Preview Engine (Agents 7-11)

> **Mandatory Voice Rule (All 11 Agents):** Every agent MUST read and obey `ops/VOICE_AND_ANTI_AI_BIBLE.md` before writing ANY email, DM, caption, Reel script, or website copy (**0 prose em dashes**, **0 banned AI buzzwords/cliches**, **0 dev jargon** in cold outreach, varied human sentence rhythm).

While **Agents 1-6** build, QA, and polish bespoke flagship websites, **Agents 7-11** run the **£0/mo, 100% ban-proof client acquisition & instant dynamic-preview engine** with **zero cold-DM bots** and **`0-15 min/week`** of owner input:

### Agent 7: Free-API Lead Scout & Queue Pipeline (`scripts/outreach-pipeline.mjs`)
* **Tools:** `Serper Free` (2,500 Google Ads queries), `Apify Free` (`$5/mo` Maps), `Reoon Free` (20/day bounce verification), `Gemini 3.5 Flash-Lite`, `ops/outreach/ZERO_BUDGET_AUTOPILOT_SETUP.md`
* **Cadence:** Weekly GitHub Action `.github/workflows/outreach-factory.yml` (`Sun 10:30 UTC`).
* **Job:** Source independent US **Plumbing, HVAC, and Roofing** shops (20+ reviews, 4.3+ stars, active Google Ads spenders prioritized), audit mobile defects, verify emails (`<1%` bounce), lint all copy (0 em dashes, 0 clichés, 0 dev jargon, 0 truncated clauses, owner-vs-gatekeeper routing), and commit updated `src/data/generated-prospects.json`, `ops/outreach/drip-queue.json` (Slots 1/2/3), `ops/outreach/contact-form-queue.md` (Top-10 warmup bridge), and `ops/outreach/hunter-batch-02.csv`.

### Agent 8: Dual Cloud Autopilot & Instant Dynamic-Preview Closer
* **Layer 1 (`ops/automation/outreach-drip.gs` across 3 free outreach Gmails):** Sends Touches 1-4 inside the same thread (`6 -> 12 -> 18/day` auto-ramp, Mon-Fri `7:00-10:30 AM` US local), auto-stops on any reply/opt-out/bounce, and replies to positive `"Sure!"` leads in **<5 minutes** with their live dynamic preview (`https://getfieldward.com/preview/<slug>`) + transparent Founding pricing + personalized Stripe Checkout link.
* **Layer 2 (`ops/automation/studio-autopilot.gs` on `okoli.emeka11@gmail.com` + `gemini-3.5-flash-lite`):** Runs 24/7 every **60 seconds** + sends a **`09:00 UK` heartbeat** and fires a **`[Scale Trigger]`** reminder when Client #1 pays `$450`+ (unlocking optional `~£62/mo` Smartlead + Workspace scale).
* **Layer 3 (Vercel Dynamic Preview Engine + GitHub Actions):** `/preview/[slug]` dynamically hydrates locked V2 Moen/Mill/Marvin layouts from `src/data/generated-prospects.json` (`dynamicParams = true`). Full bespoke customization happens after Stripe payment.

### Agent 9: Weekly IG & FB Content Factory
* **Tools:** `sharp`, Chrome CDP, `ffmpeg-static`, `scripts/generate-weekly-content.mjs` (`npm run generate:weekly-content`)
* **Cadence:** Weekly Cron **Phase 3** (`Sun 10:00 AM UK`).
* **Job:** Generate **2 real `1080x1920` H.264 `.mp4` 60fps audio-backed Mobile Makeover Reels** (Control + Challenger), **1 `4:5` Before/After Carousel**, and `SCHEDULE.md` captions ready for Tue/Thu/Sat cross-posting via **Meta Business Suite**. Always anonymize real prospects.

### Agent 10: Official Inbound DM & Social Funnel Architect
* **Tools:** `ops/marketing/META_AND_MANYCHAT_SETUP.md`, `ops/outreach/HUNTER_SETUP.md`
* **Job:** Maintain the **100% official Meta stack** (currently live at `@emekaokolistudio` + Facebook Page + ManyChat Free `"PREVIEW"` Comment-to-DM flow; ready to rename to **Fieldward** once approved). **Unofficial cold-DM browser bots are permanently banned.**

### Agent 11: Growth R&D & Optimization Lead
* **Tools:** `search_web`, `gmail readonly`, `ops/experiments/growth-log.md`
* **Cadence:** Weekly Cron **Phase 1** (`Sun 10:00 AM UK`).
* **Job:** Research top-performing IG/FB contractor marketers and cold-email reply trends. Score weekly reply/bounce rates + ManyChat inbound leads in `ops/experiments/growth-log.md` and run a controlled **70/30 Weekly A/B Split**.
