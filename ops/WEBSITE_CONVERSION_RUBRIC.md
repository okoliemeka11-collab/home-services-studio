# Website Conversion Rubric (100-Point Gate for Agents 2, 3, 4 & 5)

Mandatory standard for **Ringbase** and every client website we build. Grounded in empirical research from **Deloitte / Google (*Milliseconds Make Millions*)**, **Portent**, **Nielsen Norman Group (NN/g)**, **Baymard Institute**, **CXL Institute**, and the **Stanford Web Credibility Project**.

This rubric enforces **performance and clarity, not rigid technology bans**. Bold visual design, HD video, smooth non-trapping scroll, lightweight WebGL shaders, and purposeful 3D visuals are all welcome whenever they load fast on mobile, strengthen credibility, and keep the offer and CTA unmistakable.

---

## 0. Gold-Standard Taste Benchmarks & The 0.5-Second Rule

Before checking any rubric score, Agent 2 calibrates every candidate reference against Emeka's **5 Gold-Standard Taste Benchmarks**:

| Benchmark | What Makes It Gold-Standard |
| :--- | :--- |
| **`shopify.com`** | Full-bleed kinetic video + massive editorial typography + unmistakable offer |
| **`revolut.com`** | High-contrast editorial hero + scroll-driven card docking & tactile 3D/glass motion |
| **`whop.com`** | Vibrant high-energy modern UI + oversized headline + live interactive product/earnings cards |
| **`stripe.com`** | Lightweight GPU WebGL mesh gradient + interactive product UI + instant clarity |
| **`quilt.com`** | Warm architectural photography/video + buttery smooth scroll pacing |

**4 Permanent Taste Rules (Mandatory for Agent 2):**
1. **0.5-Second First-Impression Rule:** The hero must feel like a `$100k+` consumer-grade flagship the instant it opens. Reject safe corporate B2B templates (e.g., `servicetitan.com`-style boxed hero + generic rep + stacked white cards).
2. **Kinetic Scroll & Tactile Motion:** Smooth scroll feel + purposeful scroll-triggered choreography (docking cards, parallax depth, crisp interactive transitions), never static stacked boxes.
3. **Warm / Vibrant Authority:** Confident light, color, and human energy over sterile corporate grey or cold dark developer minimalism (e.g., `linear.app`-style dark voids, unless explicitly requested).
4. **Conversion-Sharp Underneath:** Zero blocking preloaders, 3-second plain-English clarity, real proof, fast mobile fallback, and one unmistakable primary CTA.

---

## 1. Empirical Research Backing (Performance & Clarity, Not Tech Bans)

| Research Authority | Key Finding | Direct Rule for Every Ringbase Build |
| :--- | :--- | :--- |
| **Deloitte / Google (*Milliseconds Make Millions*, 30M+ mobile sessions)** | A **0.1s (100ms)** mobile speed improvement lifts conversions by **+8.4%** (retail) to **+10.1%** (travel). **53%** of mobile visitors abandon pages taking **> 3s** to load. | **Ban blocking preloaders and splash curtains** (`0ms` artificial delay before content is visible). Non-blocking hero entrance animations are fine. Target **`< 1.5s–2.0s` mobile LCP**. |
| **Portent (100M+ pageviews)** | Sites loading in **1 second** convert roughly **3x higher** than sites loading in **5 seconds**. | Keep JS payloads lean and optimize media so heavy effects never stall first paint on mid-range phones. |
| **Stanford Web Credibility Project** | **46.1%** of users judge a company's credibility primarily on visual design polish. | **Welcome lightweight WebGL (e.g., GPU-offloaded shader gradients like Stripe), purposeful 3D visuals, HD video, smooth non-trapping scroll (`prefers-reduced-motion` safe), and bold interactive motion** when they load fast on mobile (or fall back cleanly to a crisp poster/video on phones) and never obscure the headline or CTA. |
| **Nielsen Norman Group (NN/g)** | Users do not read B2B sites word-for-word; they **scan**. Cryptic, vague headlines cause instant exits when visitors cannot tell what you sell in seconds. | Hero H1 must pass the **5-second clarity test** in plain English (what it is, who it is for, main outcome). |
| **CXL Institute** | B2B buyers fear **financial/reputation risk** and **"sales trap" forms** that trigger pushy phone calls. Generic buzzwords erode trust. | Pair every primary CTA on our finished builds with explicit **risk reversal** (*"Inspect a live mockup before paying · No sales calls"*). |
| **Baymard Institute** | Hiding pricing behind mandatory "Contact Sales" walls creates friction on our own small-business offer. Clear scope comparisons reduce hesitation. | Show **transparent pricing or clear starting scope** on **our finished builds**. **Important Agent 2 distinction:** do NOT disqualify an elite `\$50k–\$100k+` reference site just because that enterprise brand uses "Book a Demo" instead of public pricing. Judge references on architecture, visual authority, speed, and proof layout, then inject transparent pricing and zero-friction CTAs when Agents 3 and 4 build our version. |

---

## 2. What We Ban vs. What We Welcome

| Dimension | BANNED (Blocking / Empty-Shell Anti-Patterns) | WELCOME (High-Craft, High-Converting Websites) |
| :--- | :--- | :--- |
| **First Load** | 1.5–3s fake preloaders, logo curtains, or loading percentages holding back content | Instant first paint (`0ms` artificial delay) with crisp headline and CTA visible immediately; non-blocking entrance motion is fine |
| **WebGL & 3D** | Bloated, lagging multi-megabyte 3D scenes on 4G phones or meaningless floating blobs | Lightweight GPU-offloaded WebGL shaders, purposeful 3D product visuals, and crisp mobile poster/video fallbacks |
| **Scrolling** | Scroll traps that hijack reading, stall scanning, or break accessibility | Smooth, non-trapping scroll (`prefers-reduced-motion` safe) and subtle scroll-linked reveals that reward scanning |
| **Headline & Offer** | Cryptic art-site slogans with no clear offer or proof (*"Architectural Digital Elegance"*) | Bold, memorable copy that still passes the 5-second clarity test (*"Mobile websites for plumbing, roofing & HVAC"*) |
| **Hero Proof** | Generic unrelated stock photos or empty dark filler screens | Interactive product demos, live looping trade video, or striking product visuals right at the fold |
| **CTAs & Pricing** | Competing weak ghost buttons or hidden pricing on **our own** contractor builds | 1 dominant high-contrast `#D94E28` primary CTA with clear risk reversal, plus transparent pricing (`$450 flat setup + $49/month`) on our finished sites |

---

## 3. Updated 100-Point Gate (Minimum `90/100` to Ship)

Agent 2 uses this rubric to filter reference sites (judging structural craft, speed, and proof slots without disqualifying enterprise "Book a Demo" sites). Agent 5 scores every finished Ringbase/client build before launch (**minimum `90/100` required**, zero automatic disqualifiers).

### Part A: Conversion & Speed (50 Points)
1. **5-Second Value Prop Clarity (10 pts):** Plain-English H1 and subhead immediately state what you sell, who it serves, and the outcome.
2. **Instant Paint & Mobile Speed (10 pts):** Zero blocking preloaders or entry popups, fast LCP (`< 1.5s–2.0s` target), lean media and bundles.
3. **Visual / Interactive Product or Trade Proof (10 pts):** Real live demos, HD video, interactive UI, or sharp product visuals visible at or near the fold.
4. **CTA Hierarchy & Risk Reversal (10 pts):** Dominant high-contrast primary CTA above the fold and pre-footer, paired with clear risk reversal on our builds (or clean demo/trial CTA structure on references).
5. **Pricing Clarity & Objection Removal (10 pts):** Applied to our finished builds (transparent pricing, clear comparison, honest FAQ, legal/contact links). On references, evaluate whether the layout provides strong proof/pricing/FAQ slots we can adapt.

### Part B: Visual Craft, Motion & Zero-Defect Execution (50 Points)
6. **Architectural Hierarchy & High-Impact Polish (10 pts):** Strong whitespace, cohesive color palette, sharp typography scale, and unmistakable category authority.
7. **Responsive Excellence (10 pts):** Clean layout with `0px` horizontal overflow across Desktop (`1440x900`), Tablet (`768x1024`), and Mobile (`390x844`).
8. **Purposeful Motion, Video & Lightweight WebGL Discipline (10 pts):** Smooth micro-interactions, live looping video, non-trapping scroll, or fast GPU WebGL/3D with clean mobile fallbacks and `prefers-reduced-motion` support.
9. **Accessibility & Form Rigor (10 pts):** WCAG AA+ contrast, visible focus rings, `Escape` modal dismissal with scroll lock, inline `role="alert"` validation and reset state.
10. **Anti-AI Voice & Zero Console/Network Errors (10 pts):** Zero em dashes (`—`), zero banned buzzwords, zero fake testimonials/metrics, zero console errors, and zero failed HTTP requests.

### Automatic Disqualifiers (5 Only)
1. **Blocking preloader / splash curtain** delaying hero paint
2. **Empty-shell art site** with no clear offer/proof, or a **scroll trap** that blocks normal reading
3. **Laggy, unoptimized heavy 3D or media** that breaks mobile speed or responsiveness
4. **Broken buttons, bare `mailto:` primary CTAs, or horizontal overflow on mobile**
5. **Safe / generic corporate B2B template** lacking an impressive 0.5-second first impression (such as a boxed hero + stock rep + static card grid)
