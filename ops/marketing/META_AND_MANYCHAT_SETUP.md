# Meta Business Suite + Facebook Page + ManyChat — 10-Minute Official Setup

Zero cold-DM bots. **100% official Meta Graph API** — cross-posts every Reel & Carousel to **Instagram AND Facebook** simultaneously and converts every **`PREVIEW`** comment into an automated DM routed straight to **`okoli.emeka11@gmail.com`**.

---

## Step 1 — Create Your Dedicated Facebook Business Page (3 Mins)
1. Open [facebook.com/pages/create](https://www.facebook.com/pages/create) (from your personal FB login — your personal profile stays 100% separate).
2. **Page Name:** `Emeka Okoli Studio`
3. **Category:** `Web Designer` (secondary: `Marketing Agency`)
4. **Bio:**
   ```
   Mobile-first websites for plumbers, roofers & HVAC pros. Free preview first — $450 flat, live in 48 hrs.
   ```
5. **Visual Assets:**
   * **Profile Photo:** Your crisp collared-shirt headshot (exact same photo as `@okoli.emeka11`).
   * **Cover Photo:** Upload **`ops/marketing/facebook-pack/fb-cover-1640x624.png`**.
6. **Action Button:** Set to **`Learn More`** → `https://emeka-studio.vercel.app/`.
7. **Email:** `okoli.emeka11@gmail.com`.

---

## Step 2 — Link Instagram & Facebook in Meta Business Suite (2 Mins)
1. Open [business.facebook.com](https://business.facebook.com/) → select **`Emeka Okoli Studio`**.
2. Go to **Settings → Connected Assets → Instagram** → connect **`@okoli.emeka11`**.
3. Now every post/Reel scheduled inside **Meta Business Suite → Planner** publishes to **both Instagram AND Facebook** automatically!
4. **Schedule Week 01 (`ops/marketing/weekly/week-01/SCHEDULE.md`):**
   * **Tue:** `reel-1-roast-makeover.mp4` (`1:00 PM UK` / `8:00 AM` US Eastern)
   * **Thu:** `carousel-before-after/` (`1:00 PM UK`)
   * **Sat:** `reel-2-3-second-rule.mp4` (`3:00 PM UK` / `10:00 AM` US Eastern)

---

## Step 3 — Wire Official ManyChat Free `"PREVIEW"` Funnel (5 Mins)
1. Go to [manychat.com](https://manychat.com/) → **Get Started Free** (free up to 1,000 contacts — `$0` upfront).
2. Choose **Continue with Facebook / Instagram** (official Meta OAuth — never enter your IG password directly!). Connect **both** `@okoli.emeka11` and **`Emeka Okoli Studio`**.
3. Click **Automation → New Automation** and build this exact **3-node flow** (duplicate once for Instagram + once for Facebook):
   * **Trigger:** `User comments on your Post or Reel` → **Any Post or Reel** → Keyword contains **`PREVIEW`** (case-insensitive).
   * **Optional Public Comment Reply** (boosts algorithm reach!): Rotate 2–3 replies like *"Sent you a quick DM! Check your messages 👇"* / *"Just dropped it in your DMs!"*.
   * **Node 1 — Instant Automated DM:**
     > Hey! Saw your PREVIEW comment — happy to mock up a free mobile preview of your site ($0 upfront, zero risk).
     >
     > What's your **website URL** and best **email** so I can send the link over?
   * **Node 2 — Capture Reply (User Input):**
     * Save their reply (URL + email).
   * **Node 3 — Confirmation + Alert Your Inbox:**
     * Send quick confirmation DM: *"Got it! I'll build your free mobile preview and email it over within 24 hours. No pressure to buy — just reply there with any tweaks!"*
     * Add action: **Send Notification Email** → **`okoli.emeka11@gmail.com`**, Subject: **`NEW MANYCHAT PREVIEW LEAD`**, Body: include IG/FB handle + their reply text!

*(The second that email hits `okoli.emeka11@gmail.com`, **Agent 8 — Speed-to-Lead Inbox Watcher** picks it up automatically, captures their `390×844` Before shot, builds their custom `/preview/<slug>`, pushes live to Vercel, generates the Before/After PNG, and stages **Email #2** in Gmail!)*
