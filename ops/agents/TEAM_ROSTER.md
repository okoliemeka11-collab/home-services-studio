# 6-Agent Reference-to-Polish AI Team Roster (Zero-Slop, Motion & Video Parity Contract)

This studio operates on a strict, high-craft 6-agent assembly line inside Antigravity Ultra. **Generic shared templates, AI slop, blocky scroll motion, and silent `<video>` → `<img>` substitutions are permanently banned.**

---

## The Permanent Zero-Slop, Motion & Video Parity Contract

1. **Autonomous Reference Selection Gate (Agent 2 — Phase 1):** Before Agent 4 writes a single line of code, Agent 2 scouts **2–3 live Awwwards SOTD / Framer Award / \$50M+ market-leader websites**, captures real screenshots, and **autonomously picks the single strongest fit** for the trade (no waiting bottleneck unless Emeka explicitly asks to choose).
2. **Mandatory 0% → 100% Motion, Scroll, Graphics & `VIDEO_SLOT` Forensics (Agent 2 — Phase 2):** Agent 2 slowly wheel-scrolls the chosen reference from `0%` to `100%`, inspects live DOM/CSS/JS physics (`Lenis`, `GSAP`, `ScrollTrigger`, `clip-path`, `transform`, curtain loaders, smart headers, hover swaps), explicitly tags every `<video>` on the reference as **`VIDEO_SLOT_1..N`**, and saves the numbered **`M1..Mn` Blueprint** under `ops/motion/<slug>-blueprint.md`.
3. **Zero Shared Cookie-Cutter Templates:** Every flagship build (Studio `/`, Plumbing, Roofing, HVAC) is its own **independent, bespoke design** faithfully matching its own approved reference—never one skeleton with swapped hex codes.
4. **Standardized Silky Scroll Engine + Real Looping Video Parity (Agent 3 & Agent 4):**
   - Every build uses `SmoothScrollEngine` (`Lenis` `lerp: 0.075`, `lenis/dist/lenis.css`, `overflow-x: clip` — **never** `overflow-x: hidden` on `html`/`body`) synced with `gsap.ticker` + `ScrollTrigger.update`.
   - Fast crisp **`~0.8–0.9s` curtain/monogram intro** whenever the approved reference has one.
   - **Mandatory `VIDEO_SLOT` Rule:** Every `VIDEO_SLOT` identified by Agent 2 MUST be filled with a **real, commercial-safe, self-hosted HD `.mp4` loop** (`< 6 MB` in `public/videos/`) sourced by Agent 3 (Mixkit / Coverr / Pexels), rendered as `<video autoPlay muted loop playsInline preload="auto" poster="...">` with an AI-generated editorial `poster` fallback and palette-matched CSS color grading. **Never silently downgrade a reference video to a still `<img>`.**
   - **3–5 bespoke AI-generated editorial photos** per site for cards, bento grids, and poster fallbacks.
5. **Brutal Creative Director, Active Wheel-Scroll & Video Playback QA (Agent 5):** Agent 5 reads the approved reference screenshot + `ops/motion/<slug>-blueprint.md`, **actively wheel-scrolls our live build from `0%` to `100%`**, verifies live DOM `transform`/`clip-path` deltas for **every `M1..Mn` item**, and runs a mandatory **Live Video Playback Audit** on EVERY `VIDEO_SLOT` (`readyState >= 2`, `!paused`, `videoWidth > 0`, and advancing `currentTime`). Scores ruthlessly out of 10 on:
   - **Visual Craft**
   - **Motion & Scroll Parity (vs. `M1..Mn` + Video Playback)**
   - **Reference Fidelity**
   - **Anti-Slop Originality**
   If **ANY** `M1..Mn` or `VIDEO_SLOT` fails, or **ANY** score is `< 9/10`, Agent 5 triggers automatic polish rounds until **100% pass and all 4 scores are ≥ 9/10**.
6. **1-at-a-Time 10/10 Sequence:** Build and verify each flagship independently to 9+/10 before moving to the next.

---

## Agent Roles

### Agent 1: Conversion Strategist
* **Tools:** `browser`, `search_web`
* **Job:** Audit the prospect's current website + Google reviews and output a **Conversion Brief** (primary CTA, top 2 real mobile flaws, services, areas, license numbers, rating/reviews, authentic review quotes).

### Agent 2: Reference Scout (Phase 1 Visuals + Phase 2 `M1..Mn` & `VIDEO_SLOT` Forensics)
* **Tools:** `search_web`, `browser`
* **Job:**
  * **Phase 1:** Scout 2–3 live Awwwards SOTD / Framer / \$50M+ market-leader sites and pick the single strongest fit.
  * **Phase 2:** Slowly wheel-scroll the chosen reference `0% → 100%`, documenting scroll physics, every section in order, every animation/graphic (`M1..Mn`), and every `<video>` (`VIDEO_SLOT_1..N`) into `ops/motion/<slug>-blueprint.md`.

### Agent 3: Brand & Visual Director (Photos + Commercial-Safe Video)
* **Tools:** `image-generator`, `browser`, `search_web`
* **Job:** Translate the approved reference into a bespoke brand identity: custom color system, editorial font pairing, trade-authentic copy, **3–5 custom AI-generated photos** (poster fallbacks + cards), and **real commercial-safe HD `.mp4` loops** (`< 6 MB` in `public/videos/`) for every `VIDEO_SLOT` with color-grading specs.

### Agent 4: Lead Frontend Builder
* **Tools:** Terminal, Files, `gh` CLI
* **Job:** Build an **independent, bespoke Next.js implementation** wired to `SmoothScrollEngine` implementing every `M1..Mn` item and every `VIDEO_SLOT` (`autoPlay muted loop playsInline preload="auto" poster="..."` + explicit `.play().catch(() => {})` on mount). Pass `npm run typecheck` and `npm run build` with zero errors before handing off to Agent 5.

### Agent 5: Brutal Creative Director, Motion & Video QA
* **Tools:** `browser`, `read_file`
* **Job:** Compare our build side-by-side against the approved reference screenshot, **actively wheel-scroll `0% → 100%`** to verify live `transform` deltas, programmatically verify **live `<video>` playback** (`readyState >= 2`, `!paused`, `videoWidth > 0`, advancing `currentTime`), confirm Desktop (`1440×900`) & Mobile (`390×844`) zero defects, and require `≥ 9/10` across all 4 dimensions.

### Agent 6: Prospector & Async Outreach Closer
* **Tools:** `search_web`, `gmail` CLI
* **Job:** Shortlist US trade businesses with **20+ Google reviews** and weak mobile sites into `ops/prospects.csv`. Stage **Permission-First, zero-link** Email #1 drafts (<55 words) in `okoli.emeka11@gmail.com` Drafts (max 5–8/day, never auto-send), FB/IG DM variants, Day-3 bumps, and Email #2 preview delivery once they reply *"Sure!"*.

---

## Permanent Strict 2-Layer Zero-Defect Gate

Every website (studio or client) must pass BOTH layers before shipping. No exceptions.

### Layer 1 — Agent 4 First-Build Engineering Contract (10 Mandatory Rules)
1. **Proportional Hover & Animation Geometry:** All text-scaled animations (e.g., `.arrow-button`, sliding labels, icon swaps) MUST use font-relative `em` units or flex-flow layout — **never** fixed `rem`/`px` offsets that collide when reused at larger heading sizes.
2. **Static `PreviewBanner` Above Header:** Render `<PreviewBanner />` outside sticky/fixed `<header>` elements so it scrolls cleanly out of view and never bloats mobile chrome or clips anchor targets.
3. **Continuous Responsive Breakpoints:** Guarantee zero navigation dead zones across Desktop (`1440px`), Tablet (`768px`), and Mobile (`390px`), with concise `<lg` dispatch bars that never truncate with ellipses.
4. **Full Modal & Drawer Accessibility:** Every `role="dialog"` modal and mobile navigation overlay MUST dismiss on `Escape`, restore focus on close, lock `document.body.style.overflow`, and pause/resume `window.__lenis`.
5. **Real Input Validation & Reset States:** Validate empty AND malformed inputs (5-digit ZIP, 10-digit phone, email format) with inline `role="alert"` messages and a reset button on every confirmation view.
6. **No Bare `mailto:` Lead CTAs:** Primary lead buttons must provide real submission delivery + an in-browser Gmail compose link (`https://mail.google.com/mail/?view=cm&fs=1...`) + 1-click clipboard copy.
7. **Clickable Positive-Z Footers:** Interactive footers use positive `z-index` and non-negative reveal offsets (`y >= 0`) so footer buttons are never shifted underneath `<main>`.
8. **Layout Polish Primitives:** Use `loading="eager"` on bento/switcher slides, `whitespace-nowrap` on license numbers, CSS Grid (`grid-rows-[1fr]`) for accordions (never clipped fixed `max-h-*`), and `select-none` on range sliders.
9. **Automated Preflight + Cold Build:** Always run `npm run qa:preflight` + a **100% cold build (deleting `.next` first)** before handing off to Agent 5.
10. **Variable Google Fonts:** Never pass static `weight` arrays to variable Google Fonts (`Cormorant_Garamond`, `Fraunces`, `Plus_Jakarta_Sans`, `Space_Grotesk`, `Geist_Mono`) in `next/font/google`.

### Layer 2 — Agent 5 Exhaustive Interactive State Matrix (Mandatory Before Shipping)
Agent 5 audits **all 3 viewports**: Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`).
1. **Hover-State Geometry Sweep:** Hover **every** animated button, link, nav pill, dual-arrow CTA, and hover-zoom card at its actual rendered font size — verify visually and via bounding boxes that hovered arrows/icons never collide with label text (`arrowIn.right < label.left`) or clip against container edges.
2. **Full Interactive Click Matrix:** Click every single CTA, header/footer link, tab switcher, accordion (including re-click collapse), map pin, modal open/close/`Escape`, and `"Back to top ↑"`.
3. **Edge, Error & Motion Verification:** Test empty/malformed form submits, gentle upward scroll header reveal, `0` console/network errors, `0px` horizontal overflow, and live `<video>` motion across frames.

---

## v4 Self-Improving Growth Engine (Agents 7–11)

> **Mandatory Voice Rule (All 11 Agents):** Every agent MUST read and obey `ops/VOICE_AND_ANTI_AI_BIBLE.md` before writing ANY email, DM, caption, Reel script, or website copy (**0 em dashes `—`**, **0 banned AI buzzwords/clichés**, honest solo-builder pricing explanation, varied human sentence rhythm).

While **Agents 1–6** build, QA, and write websites, **Agents 7–11** run the **100% ban-proof, closed-loop client acquisition engine** with **zero cold-DM bots** and **~5 minutes/week** of owner input:

### Agent 7: Prospector & Hunter Sequence Exporter
* **Tools:** `browser`, `search_web`, `scripts/export-hunter-csv.mjs` (`npm run export:hunter`)
* **Cadence:** Weekly Cron **Phase 2** (`Sun 10:00 AM UK`).
* **Job:** Audit **20–25 fresh independent US trade websites/week** at `390×844` (rotating US Eastern/Central metros: Atlanta, Jacksonville, Houston, Indianapolis, Columbus, Kansas City), append clean rows to `ops/prospects.csv`, and export a ready-to-upload **`ops/outreach/hunter-batch-XX.csv`** tagged with **`experiment_variant` (`control` 70% / `challenger` 30%)** for unattended **Hunter.io Free Gmail OAuth** sending (Touches 1–4, 6/day cap, `7:30 AM` US local, auto-stop on reply).

### Agent 8: Speed-to-Lead Inbox Watcher, Auto-Preview Builder & Closing Ops
* **Tools:** `gmail` CLI, `stripe_stripe` MCP (`GetCheckoutSessions`), **Agents 1–5**, `scripts/capture-before-after.mjs`, `scripts/export-client.mjs`, `ops/stripe-config.json`, `ops/inbox-state.json`, `git`/`gh`
* **Cadence:** Scheduled Automation (`speed-to-lead-inbox-watcher`, **Mon–Sat every 1h `11:00–23:00 UK`**, `--reuse-conversation`, drafts-only).
* **Job:** Scan `okoli.emeka11@gmail.com` for unread prospect replies, direct inbound emails, website `Free Website Preview Request` forms, `NEW SETUP ONBOARDING` forms, ManyChat leads, and bounces, **AND** poll Stripe `GetCheckoutSessions` on the active account defined in `ops/stripe-config.json` (`mode`: `"sandbox"` or `"live"`). Track processed Gmail message IDs and Stripe session IDs inside `ops/inbox-state.json` so nothing is ever processed twice. Never auto-send emails (`gmail mutate create-draft` only):
  * **`positive_preview` (`"Sure!"` / website form / ManyChat lead):** Capture Before shot → run Agents 1–5 to build bespoke `/preview/<slug>` (must pass `npm run qa:preflight` + cold build) → push live to Vercel → generate `1600×1320` Before/After PNG → stage **Email #2** in the same Gmail thread.
  * **`ready_to_buy_immediate` (direct buyer from cold outreach):** Build `/preview/<slug>` + Before/After PNG if missing → push → stage **Email #3B** containing preview link + personalized `$450` link (`?client_reference_id=<slug>&prefilled_email=<email>`).
  * **`ready_to_buy` (post-preview `"Let's go live"`):** Stage **Email #3** with personalized `$450` Setup link.
  * **`revision_request`:** Apply edits to `/preview/<slug>` → pass preflight + build → push → stage updated preview reply draft.
  * **`question_objection`:** Stage exact 0-em-dash reply from `ops/PLAYBOOK.md`.
  * **`paid_setup` (Stripe paid session or `NEW SETUP ONBOARDING` form):** Mark `paid_setup` in `ops/prospects.csv`, increment `Closed ($450)` in `ops/experiments/growth-log.md` (if slug starts with `test-`, log under a separate Test Runs note instead of production metrics), run `npm run export-client -- <slug>`, and stage **Email #4** (Launch & DNS Kickoff with 3-step registrar instructions).
  * **`site_live` (marked live by Emeka without Email #5 staged):** Stage **Email #5** with personalized `$49/mo` Hosting link + Customer Portal link.
  * **`paid_hosting` (Stripe paid hosting session):** Mark `hosting_active` in `ops/prospects.csv`.
  * **`opt_out` / `bounce`:** Mark `do_not_contact` / `bounced`.

### Agent 9: Weekly IG & FB Content Factory
* **Tools:** `sharp`, Chrome CDP, `ffmpeg-static`, `scripts/generate-weekly-content.mjs` (`npm run generate:weekly-content`)
* **Cadence:** Weekly Cron **Phase 3** (`Sun 10:00 AM UK`).
* **Job:** Generate **2 real `1080×1920` H.264 `.mp4` No-Face Mobile Makeover Reels** (**Reel #1 = proven Control hook**, **Reel #2 = Agent 11's weekly Challenger hook**), **1 `4:5` Before/After Carousel**, and `SCHEDULE.md` captions/hashtags ready for Tue/Thu/Sat cross-posting via **Meta Business Suite**.
* **Mandatory Anonymization Rule:** Public social content must **NEVER** expose a real prospect's business name, logo, city, or phone number (always blur/redact headers, cities, and copy).

### Agent 10: Official Inbound DM & Social Funnel Architect
* **Tools:** `ops/marketing/META_AND_MANYCHAT_SETUP.md`, `ops/outreach/HUNTER_SETUP.md`, `ops/marketing/facebook-pack/fb-cover-1640x624.png`
* **Job:** Maintain the **100% official Meta stack**: dedicated **`Emeka Okoli Studio` Facebook Business Page** linked to `@okoli.emeka11` in **Meta Business Suite**, and the **3-node ManyChat Free `"PREVIEW"` Comment-to-DM flow** routing captured URLs + emails straight into `okoli.emeka11@gmail.com`. **Unofficial cold-DM browser bots are permanently banned.**

### Agent 11: Growth R&D & Optimization Lead
* **Tools:** `search_web`, `gmail readonly`, `ops/experiments/growth-log.md`
* **Cadence:** Weekly Cron **Phase 1** (`Sun 10:00 AM UK`, runs *before* Agents 7 & 9).
* **Job:** Research top-performing IG/FB contractor & web-design marketers (hooks, visual pacing, CTA phrasing) and latest cold-email deliverability/reply trends. Score last week's real Gmail reply/bounce rates + ManyChat inbound lead counts in `ops/experiments/growth-log.md`, run a **Controlled 70/30 Weekly A/B Split** (70% proven Control / 30% Challenger email angle + 1 Control Reel / 1 Challenger Reel), and promote Challengers to Control only when beating baseline by **≥ +3pp** with **0%** bounce/spam spike. Zero risky Meta logins.
