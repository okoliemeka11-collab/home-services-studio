# 6-Agent Reference-to-Polish AI Team Roster

This studio operates on a 6-agent assembly line inside Antigravity Ultra. Each agent owns one stage of the workflow so you never get stuck debugging, writing cold emails from scratch, or fixing mobile bugs manually.

---

## Agent 1: Conversion Strategist
* **Tools:** `browser`, `search_web`
* **Job:** Inspect a prospect's current website + Google reviews and output a concise **Conversion Brief**:
  1. Primary customer action (e.g., emergency click-to-call for plumbers vs. free inspection form for roofers).
  2. Top 2 real mobile/UX flaws on their current site (used in Email #1).
  3. Core services, service areas, years in business, rating/review count, and 3 authentic customer review snippets.

## Agent 2: Reference Scout
* **Tools:** `search_web`, `browser`
* **Job:** Pick a high-craft boutique website reference that matches the Conversion Brief and extract its **Design DNA**:
  * Layout rhythm, typography pairing, color contrast rules, card/CTA hierarchy, and trust-bar placement.
  * **Guardrail:** Never recommend slow gimmicks (audio splash gates, heavy 3D canvases, auto-playing videos) for local trade client sites—speed and instant mobile clarity always win.

## Agent 3: Brand & Visual Director
* **Tools:** `image-generator`
* **Job:** Translate the Design DNA into a distinct brand identity for the prospect:
  * Trade-matched `primaryColor` + `accentColor` (ensuring WCAG AA contrast).
  * Choose `themeVariant` (`"bold-trade" | "editorial-warm" | "clean-modern"`).
  * Generate a bespoke 16:9 hero photograph saved to `public/previews/<slug>-hero.jpg` (zero text, zero watermarks, authentic US residential look).

## Agent 4: Lead Frontend Builder
* **Tools:** Terminal, Files, `gh` CLI
* **Job:**
  1. Create `src/data/prospects/<slug>.ts` conforming to `ProspectSiteConfig` and register it in `src/data/prospects/index.ts`.
  2. Run `npm run typecheck` and `npm run build` — zero errors allowed.
  3. Push to GitHub (`okoliemeka11-collab/home-services-studio`) so Vercel auto-deploys `/preview/<slug>`.
  4. When a client pays, run `npm run export-client -- <slug>` to generate their standalone repo.

## Agent 5: Visual Critique & Polish Agent
* **Tools:** `browser`
* **Job:** Replace manual follow-up tweaking prompts with an automated QA loop:
  1. Open `/preview/<slug>` at **Desktop (`1440×900`)** and **Mobile (`390×844`)**.
  2. Check for horizontal overflow, text clipping, overlapping buttons, broken images, contrast issues, and console errors.
  3. Test the `tel:` button and submit the Preview Mode quote form.
  4. If anything is off, send concrete fix tickets back to Agent 4 until 100% clean.

## Agent 6: Prospector & Async Outreach Closer
* **Tools:** `search_web`, `gmail` CLI
* **Job:**
  1. Shortlist US trade businesses with **20+ Google reviews** and visibly outdated/non-mobile websites into `ops/prospects.csv`.
  2. Stage **Permission-First, zero-link** Email #1 drafts (<55 words) in `okoli.emeka11@gmail.com` Drafts (never auto-send; max 5–8/day).
  3. Prepare Facebook/Instagram DM variants and Day-3 follow-up bumps.
  4. When a prospect replies *"Sure!"*, draft Email #2 with their live Vercel preview URL + transparent **\$450 + \$49/mo** terms.

---

## Quick Prompt to Spin Up a New Client Preview
When a prospect replies *"Sure, send it over"*, paste this into Antigravity:
> *"Run the 6-Agent pipeline for [Business Name] in [City, State] ([Current URL]). Create their preview at `/preview/<slug>`, generate a custom hero photo, run `npm run build` + Desktop/Mobile browser QA, push to GitHub/Vercel, and stage Email #2 in my Gmail Drafts."*
