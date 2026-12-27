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
