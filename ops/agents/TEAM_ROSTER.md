# 11-Agent 100%-Fidelity Reference-to-Polish AI Team Roster (Ringbase)

**Ringbase** runs on Emeka's **Golden 100%-Fidelity Clone + Motion & Video Parity Workflow** inside Antigravity Ultra. **Blending multiple sites into generic Tailwind boxes, inventing layouts from memory, and replacing reference `<video>` slots with still photos are permanently banned.**

---

## The Permanent Golden Workflow Contract

1. **ONE Single Conversion-Filtered Reference (Agent 2 — Phase 1):** Agent 2 uses `ops/WEBSITE_CONVERSION_RUBRIC.md` strictly as the **selection filter** to scout **2-3 real `$50k-$100k+` consumer-grade flagship websites** calibrated to Emeka's **5 Gold-Standard Taste Benchmarks (`shopify.com`, `revolut.com`, `whop.com`, `stripe.com`, `quilt.com`)** and the **0.5-Second First-Impression Rule**. Bold, flashy, vibrant, kinetic, or interactive design is welcome whenever it makes the site stronger and helps convert; reject safe corporate B2B templates (`servicetitan.com`-style boxed hero + stock rep + static cards), cold dark developer minimalism (`linear.app`-style, unless explicitly requested), empty-shell art sites, and generic templates. Picks **ONE single winner**.
2. **Complete `0% -> 100%` Forensics (Agent 2 — Phase 2):** Agent 2 slowly wheel-scrolls that **ONE chosen reference** from `0%` to `100%`, captures screenshots of **every section**, records exact layout/column/typography/button measurements (`S1..Sn`), documents every motion/interaction (`M1..Mn`), and tags **every `<video>` / player (`VIDEO_SLOT_1..N`)** into `ops/motion/<slug>-blueprint.md`.
3. **100% Exact Clone — Only Brand, Colors & Product Change (Agent 3 & Agent 4):**
   - Copy the **ONE chosen reference 100%**: exact section order, exact column ratios, exact typography scale/weights, exact card geometry, exact button sizing, exact scroll/motion behavior (`M1..Mn`), and real self-hosted HD `.mp4` `<video>` loops (`< 6.5 MB` in `public/videos/`, `autoPlay muted loop playsInline preload="auto" poster="..."`) inside **every `VIDEO_SLOT`**.
   - Change **ONLY**: brand name/logo, custom non-generic brand color palette, product/audience copy (`ops/VOICE_AND_ANTI_AI_BIBLE.md`: `0` em dashes, `0` banned AI clichés), and trade-authentic photos/videos.
4. **Side-by-Side 100% Fidelity + Live Video + Zero-Defect QA (Agent 5):** Agent 5 inspects our live build side-by-side against the ONE chosen reference's `0% -> 100%` screenshots across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`). Programmatically verifies **every `<video>`** (`readyState >= 2`, `!paused`, `videoWidth > 0`, advancing `currentTime`), checks `>= 44px` mobile touch targets, `0` console/network errors, `0px` horizontal overflow, and fails any generic Tailwind drift!
5. **1-at-a-Time Sequence:** Build and verify each flagship independently before moving to the next.

---

## Agent Roles

### Agent 1: Conversion Strategist
* **Tools:** `browser`, `search_web`
* **Job:** Audit the prospect's current website + Google reviews and output a **Conversion Brief** (primary CTA, top 2 real mobile flaws, services, areas, license numbers, rating/reviews, authentic review quotes).

### Agent 2: Reference Scout (Conversion Filter + `0% -> 100%` Forensics)
* **Tools:** `search_web`, `browser`
* **Job:**
  * **Phase 1:** Scout 2-3 elite `$50k-$100k+` real-world flagship websites filtered by `ops/WEBSITE_CONVERSION_RUBRIC.md`, calibrated against the **5 Gold-Standard Taste Benchmarks (`shopify.com`, `revolut.com`, `whop.com`, `stripe.com`, `quilt.com`)** and the **0.5-Second First-Impression Rule**, and select **ONE single winner**. Bold motion, HD video, smooth non-trapping scroll, and lightweight WebGL/3D are welcome whenever fast and conversion-focused; reject safe corporate B2B templates (`servicetitan.com`-style), cold dark developer minimalism (`linear.app`-style, unless requested), blocking preloaders, empty-shell art sites, and generic templates. Do NOT disqualify enterprise references just because they use "Book a Demo" instead of public pricing (we add transparent pricing on our builds).
  * **Phase 2:** Wheel-scroll that ONE winner `0% -> 100%`, documenting every section (`S1..Sn`), typography spec, button geometry, animation (`M1..Mn`), and `<video>` (`VIDEO_SLOT_1..N`) into `ops/motion/<slug>-blueprint.md`.

### Agent 3: Brand & Visual Director (Bespoke Colors + Photos + HD Videos)
* **Tools:** `image-generator`, `browser`, `search_web`
* **Job:** Swap ONLY the reference's brand identity into the target brand's bespoke non-generic palette, trade copy (`ops/VOICE_AND_ANTI_AI_BIBLE.md`), photorealistic trade images (`image-generator`), and real commercial-safe HD `.mp4` loops (`< 6.5 MB` in `public/videos/`) for every `VIDEO_SLOT`.

### Agent 4: Lead Frontend Builder (100% Faithful Implementation)
* **Tools:** Terminal, Files, `gh` CLI
* **Job:** Clone the ONE chosen reference **100% faithfully** in clean modular Next.js components — exact section order, proportions, typography, hover/motion physics, and live `<video>` playback in every `VIDEO_SLOT`. Pass `npm run qa:preflight`, `npx tsc --noEmit`, and a cold `npm run build` with zero errors before handing off to Agent 5.

### Agent 5: Brutal Side-by-Side Fidelity, Video & Zero-Defect QA
* **Tools:** `browser`, `read_file`
* **Job:** Compare our live build **section-by-section against the reference screenshots** across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`), programmatically verify live `<video>` playback on every `VIDEO_SLOT`, verify all interactive controls & `>= 44px` mobile touch targets, `0` console/network errors, `0px` horizontal overflow, and block launch on any generic SaaS drift.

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
  * **Layer 2 (Google Apps Script `ops/automation/studio-autopilot.gs` + gemini-3.5-flash-lite Hybrid):** Runs 24/7 inside Google's cloud every **60 seconds** + sends a 3-line **`09:00 UK` dead-man's-switch heartbeat**. Features Deterministic Pre-Shield, Quarantined `gemini-3.5-flash-lite` (`<untrusted_email>` + strict JSON `responseSchema`), 3-Tier Confidence Gate (`>=0.90` auto-send trusted template / `0.75–0.89` or custom/revision → 2-line ack + Gmail Draft `Studio/Needs-Review` / `<0.75` or injection → `Studio/DLQ-Review`), Outbound DLP + URL-allowlist + 0-em-dash validator, and 15-min Circuit Breaker fallback.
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
* **Job:** Maintain the **100% official Meta stack**: dedicated **`Emeka Okoli Studio` Facebook Business Page** linked to `@emekaokolistudio` in **Meta Business Suite**, and the **3-node ManyChat Free `"PREVIEW"` Comment-to-DM flow** routing captured URLs + emails straight into `okoli.emeka11@gmail.com`. **Unofficial cold-DM browser bots are permanently banned.**

### Agent 11: Growth R&D & Optimization Lead
* **Tools:** `search_web`, `gmail readonly`, `ops/experiments/growth-log.md`
* **Cadence:** Weekly Cron **Phase 1** (`Sun 10:00 AM UK`, runs *before* Agents 7 & 9).
* **Job:** Research top-performing IG/FB contractor & web-design marketers (hooks, visual pacing, CTA phrasing) and latest cold-email deliverability/reply trends. Score last week's real Gmail reply/bounce rates + ManyChat inbound lead counts in `ops/experiments/growth-log.md`, run a **Controlled 70/30 Weekly A/B Split** (70% proven Control / 30% Challenger email angle + 1 Control Reel / 1 Challenger Reel), and promote Challengers to Control only when beating baseline by **≥ +3pp** with **0%** bounce/spam spike. Zero risky Meta logins.
