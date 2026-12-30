# 11-Agent Conversion-First AI Team Roster (Ringbase)

**Ringbase** operates on an evidence-backed, conversion-first assembly line inside Antigravity Ultra. **Flashy vanity sites, preloader curtains, scroll-jacking, generic shared templates, and AI slop are permanently banned.**

---

## The Permanent Conversion-First & Anti-Slop Contract (`ops/WEBSITE_CONVERSION_RUBRIC.md`)

1. **Conversion-First Reference Selection Gate (Agent 2):** Before Agent 4 writes code, Agent 2 scouts **2-3 billion-dollar B2B / category-leader websites** (e.g., `ramp.com`, `getjobber.com`, `stripe.com`) scored strictly against the **100-Point Conversion Rubric** (`ops/WEBSITE_CONVERSION_RUBRIC.md`). Flashy Awwwards art-museum sites with preloaders or scroll-jacking are **automatically disqualified** for B2B conversion builds.
2. **Mandatory `S1..S8` Architecture & `M1..M6` Motion Blueprint (Agent 2):** Agent 2 documents ordered conversion sections (`S1..S8`), real product/demo proof points, risk-reversal microcopy, and purposeful low-friction micro-interactions (`M1..M6`, zero scroll-jacking, zero preloader delay) under `ops/motion/<slug>-blueprint.md`.
3. **Zero Shared Cookie-Cutter Templates:** Every flagship build (`Ringbase /`, Plumbing, Roofing, HVAC) is an independent, trade-authentic implementation tailored to its approved benchmark and buyer psychology.
4. **Speed & Motion Discipline (Agent 3 & Agent 4):**
   - **Flagship B2B conversion sites (like `Ringbase /`):** Pure native browser scroll (`0ms` preloader delay, `< 1.2s` mobile first paint), crisp sticky header elevation, inline single-field capture, high-contrast `#EA580C` primary CTA, and transparent pricing.
   - **Trade demo showcases (`/preview/demo-*`):** Keep `SmoothScrollEngine` / real commercial-safe HD `.mp4` loops ONLY when they stay fast (`< 6 MB` in `public/videos/`, `autoPlay muted loop playsInline preload="auto" poster="..."`) and never block the 1-tap Call CTA.
5. **Brutal Conversion & Visual QA (Agent 5):** Agent 5 scores every live build against the **100-Point Rubric (`ops/WEBSITE_CONVERSION_RUBRIC.md`)** across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`):
   - **Part A: Conversion Architecture & Speed (50 pts)**
   - **Part B: Visual Craft & Zero-Defect Execution (50 pts)**
   Minimum **`90/100` required to ship**, with **0** disqualifiers, **0** console/network errors, and **0px** horizontal overflow.
6. **1-at-a-Time Sequence:** Build and verify each flagship independently to `>= 90/100` before moving to the next.

---

## Agent Roles

### Agent 1: Conversion Strategist
* **Tools:** `browser`, `search_web`
* **Job:** Audit the prospect's current website + Google reviews and output a **Conversion Brief** (primary CTA, top 2 real mobile flaws, services, areas, license numbers, rating/reviews, authentic review quotes).

### Agent 2: Reference Scout (Conversion-First `S1..S8` & `M1..M6` Forensics)
* **Tools:** `search_web`, `browser`
* **Job:**
  * Scout 2-3 live high-converting B2B or `$50M+` trade-category benchmarks and score them using **`ops/WEBSITE_CONVERSION_RUBRIC.md`** (50 pts Conversion + 50 pts Craft). Disqualify preloaders, scroll-jacking, vague poetic H1s, and hidden pricing.
  * Document exact ordered sections (`S1..S8`) and purposeful micro-interactions (`M1..M6`) into `ops/motion/<slug>-blueprint.md`.

### Agent 3: Brand & Visual Director (Photos + Copy + Color Systems)
* **Tools:** `image-generator`, `browser`, `search_web`
* **Job:** Translate the approved benchmark into a distinct, trade-authentic identity obeying `ops/VOICE_AND_ANTI_AI_BIBLE.md` and `ops/BRAND_STRATEGY_RINGBASE.md` (`0` em dashes, `0` banned buzzwords, WCAG AA+ contrast, high-contrast primary CTA, crisp trade imagery).

### Agent 4: Lead Frontend Builder
* **Tools:** Terminal, Files, `gh` CLI
* **Job:** Build fast, accessible, responsive Next.js implementations matching the `S1..S8` conversion blueprint and `M1..M6` micro-interactions. Pass `npm run qa:preflight`, `npx tsc --noEmit`, and a cold `npm run build` with zero errors before handing off to Agent 5.

### Agent 5: Brutal Conversion & Visual QA Auditor
* **Tools:** `browser`, `read_file`
* **Job:** Audit Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`) live in the browser. Score every build on the **100-Point Rubric (`ops/WEBSITE_CONVERSION_RUBRIC.md`)**, verify zero preloader delay, test every interactive click/input/accordion/modal state, confirm `0` console errors and `0px` horizontal overflow, and block launch until score is **`>= 90/100`**.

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

### Agent 8: Stateless Stripe Reconciliation & Outbox Watcher (7-Pillar Hybrid Cloud Autopilot)
* **Tools:** `stripe_stripe` MCP (`GetCheckoutSessions`), file tools (`ops/stripe-config.json`, `ops/inbox-state.json`, `ops/outbox.json`, `ops/prospects.csv`, `ops/experiments/growth-log.md`), **Agents 1–5** (on-demand bespoke previews)
* **Cloud-First Zero-Block Architecture (7 Pillars):**
  * **Layer 1 (Hunter.io Free):** Cold outbound sequences ONLY (Touches 1–4, `6/day` cap).
  * **Layer 2 (Google Apps Script `ops/automation/studio-autopilot.gs` + Gemini 2.5 Flash Hybrid):** Runs 24/7 inside Google's cloud every **60 seconds** + sends a 3-line **`09:00 UK` dead-man's-switch heartbeat**. Features Deterministic Pre-Shield, Quarantined Gemini 2.5 Flash (`<untrusted_email>` + strict JSON `responseSchema`), 3-Tier Confidence Gate (`>=0.90` auto-send trusted template / `0.75–0.89` or custom/revision → 2-line ack + Gmail Draft `Studio/Needs-Review` / `<0.75` or injection → `Studio/DLQ-Review`), Outbound DLP + URL-allowlist + 0-em-dash validator, and 15-min Circuit Breaker fallback.
  * **Layer 3 (Vercel API + GitHub Actions + Stateless Agent 8):**
    * `POST /api/webhooks/stripe` (HMAC verified + event dedupe) and `POST /api/intake` fire instant `< 3–5s` emails via Apps Script; `GET /api/health` exposes live status.
    * **GitHub Actions (`.github/workflows/ci-and-health.yml` & `sunday-ops.yml`)** runs `npm run test:autopilot` (38+ adversarial & regression checks), `qa:preflight`, `typecheck`, live HTTP 200 smoke tests, and Sunday ops validation on Linux cloud.
    * **Agent 8** runs **stateless** (`--model=flash`, no `--reuse-conversation` token bloat, zero Windows shell denials!) using only Stripe MCP + file tools to reconcile paid sessions and queue Email #5. Bespoke `/preview/<slug>` sites are built on-demand with Agents 1–5 and dropped into `ops/outbox.json` for `< 60s` automatic delivery.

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
