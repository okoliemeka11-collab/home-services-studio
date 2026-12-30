# Website Conversion Rubric (100-Point Gate for Agents 2, 3, 4 & 5)

Mandatory standard for **Ringbase** and every client website we build. Synthesizes empirical research from **Nielsen Norman Group (NN/g)**, **Baymard Institute**, **CXL Institute**, **Stanford Web Credibility Project**, and **Deloitte / Google (*Milliseconds Make Millions*)**.

---

## 1. Empirical Evidence: Why Flashy "Awwwards" Sites Often Lose Clients

| Research Authority | Key Finding | Direct Rule for Every Ringbase Build |
| :--- | :--- | :--- |
| **Deloitte / Google (*Milliseconds Make Millions*)** | A **0.1s (100ms)** mobile speed improvement lifts conversions by **+8.4%** (retail) to **+10.1%** (travel). **53%** of mobile users abandon sites taking **> 3s** to load. | **BAN preloader curtains, splash delays, and bloated WebGL.** First meaningful paint target: **`< 1.2s`**. |
| **Nielsen Norman Group (NN/g)** | Users do not read B2B sites word-for-word; they **scan**. Clever/vague poetic headlines cause instant exits when visitors cannot tell what you sell in seconds. | Hero H1 must pass the **50ms / 5-second clarity test** in plain English (what it is, who it is for, main outcome). |
| **CXL Institute** | B2B buyers fear two things: **financial/reputation risk** and **"sales trap" forms** that trigger pushy phone calls. Generic buzzwords lower trust. | Pair every primary CTA with explicit **risk reversal** (*"Inspect a live mockup before paying · No sales calls"*). |
| **Baymard Institute** | Hiding pricing behind mandatory "Contact Sales" walls creates severe friction. Clear side-by-side comparisons reduce buyer hesitation. | Show **transparent pricing or clear starting scope** directly on the page plus an honest comparison table. |
| **Stanford Web Credibility Project** | Polished "empty shell" sites without verifiable proof, real product artifacts, or clear legal/contact identity drop credibility toward zero. | Show **live clickable trade demos**, real `/privacy` & `/terms`, clear email/ownership policy, and zero fake stock testimonials. |
| **UX Research on Scroll-Jacking** | Overriding native browser scroll breaks muscle memory, stops scanning, hurts accessibility, and frustrates time-poor business owners. | **Use pure native scrolling** on B2B conversion sites. Save animations for purposeful micro-interactions (`<= 300ms`, `prefers-reduced-motion` safe). |

---

## 2. Flashy Vanity vs. High-Converting Craft

| Dimension | BANNED on Conversion Sites (Flashy Vanity) | MANDATORY on Ringbase Sites (Revenue Craft) |
| :--- | :--- | :--- |
| **First Load** | 1-2s monogram curtain / loading percentage | Instant paint (`0ms` artificial delay), crisp readable hero above the fold |
| **Scrolling** | Hijacked scroll timelines, forced horizontal scroll traps | Pure native browser scroll with crisp sticky header elevation |
| **Headline** | Poetic/abstract slogan (*"Architectural Digital Elegance"*) | Plain outcome (*"Websites that make your phone ring."*) |
| **Hero Proof** | Generic stock photo or abstract 3D blob | Interactive live product/site showcase directly at the fold |
| **CTAs** | Competing ghost buttons with vague copy (*"Learn More"*, *"Explore"*) | 1 high-contrast `#EA580C` primary CTA with outcome copy (*"Get Free Preview"*) + explicit risk reversal |
| **Pricing** | Hidden behind mandatory discovery calls | Clear `$450 flat + $49/mo` scope + self-serve checkout option for ready buyers |
| **Motion** | Heavy WebGL shaders, distracting floating blobs | Subtle `150-250ms` tab crossfades, accordion glides, border highlights, 1-time metric count-up |

---

## 3. Permanent 100-Point Reference Scout & Visual QA Rubric

Agent 2 uses this rubric to select reference sites. Agent 5 uses this rubric to score every finished build before shipping (**minimum `90/100` required to ship**, zero critical defects allowed).

### Part A: Conversion Architecture & Speed (50 Points)
1. **50ms Value Prop Clarity (10 pts):** Plain-English H1 + subhead immediately answer what you sell, who it serves, and why it matters.
2. **Zero Load Friction & Speed (10 pts):** Zero preloader curtains, zero entry popups/chat-spam walls, native scroll, `< 1.5s` perceived load.
3. **Interactive Product / Trade Proof (10 pts):** Real live demos or product UI visible immediately without scrolling through filler copy.
4. **CTA Hierarchy & Risk Reversal (10 pts):** Single dominant high-contrast CTA above the fold and pre-footer, paired with clear risk-reversal microcopy and Dual-Door path (free preview OR direct buy).
5. **Pricing Transparency & Objection Removal (10 pts):** Clear pricing/scope, comparison vs. old alternative, honest FAQ accordion, and real contact/legal links.

### Part B: Visual Craft & Zero-Defect Execution (50 Points)
6. **Architectural Hierarchy & Restraint (10 pts):** Disciplined whitespace, consistent stone/white/slate rhythm, sharp typography scale, zero visual clutter.
7. **Responsive Excellence (10 pts):** Clean layout with `0px` horizontal overflow across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`).
8. **Micro-Interaction Discipline (10 pts):** Smooth purposeful state transitions (`M1..M6`), zero colliding hover arrows, `prefers-reduced-motion` support.
9. **Accessibility & Form Rigor (10 pts):** WCAG AA+ contrast, visible focus rings, `Escape` modal dismissal + scroll lock, inline `role="alert"` validation with reset state.
10. **Anti-AI Voice & Trust Audit (10 pts):** Zero em dashes (`\u2014`), zero banned buzzwords, zero fake testimonial names/metrics, zero console/network errors.

**Automatic Disqualifiers (Fail Regardless of Score):**
- Preloader curtain or splash screen delaying above-the-fold content
- Scroll-jacking that blocks normal mouse-wheel scanning
- Hidden pricing or mandatory phone-call wall
- Broken buttons, bare `mailto:` primary CTAs, or horizontal overflow on mobile
