# 2-Minute Zero-Touch Cloud Autopilot Setup

This turns your entire email + payment pipeline into **100% real-time, 24/7 cloud automation** (runs even when your laptop is off, with zero manual Draft clicking and zero banned bots).

## Why 3 Layers Work Together
1. **Layer 1: Hunter.io Free** = Cold outbound sequences ONLY (Touches 1 to 4, `6/day` cap).
2. **Layer 2: Google Apps Script ([studio-autopilot.gs](./studio-autopilot.gs))** = Official Google cloud runner checking `okoli.emeka11@gmail.com` **every 60 seconds 24/7** AND auto-sending queued items from `ops/outbox.json`. Zero drafts waiting on you.
3. **Layer 3: Vercel API Routes + Stripe Webhooks + Agent 8** =
   - `POST https://emeka-studio.vercel.app/api/webhooks/stripe` verifies Stripe's HMAC signature and triggers Apps Script in **< 3 seconds** after any `\$450` or `\$49/mo` payment.
   - `POST https://emeka-studio.vercel.app/api/intake` sends website preview requests and `/thank-you` domain onboarding straight to Apps Script in **< 5 seconds** (falls back to FormSubmit automatically if not yet configured).
   - **Agent 8** watches GitHub `lead-preview` issues (no Windows Gmail CLI dependency!), builds bespoke `/preview/<slug>` sites + Before/After PNGs, and writes Email #2 / Email #5 to `ops/outbox.json` so Google Apps Script **auto-sends them within 60 seconds**.

---

## Step 1 — Paste the Script into Google Apps Script (60 seconds)
1. Go to [script.google.com](https://script.google.com) signed in as `okoli.emeka11@gmail.com`.
2. Click **New project** and rename it `Emeka Studio Autopilot`.
3. Delete the sample `myFunction()` code and paste the entire contents of **[ops/automation/studio-autopilot.gs](./studio-autopilot.gs)**.
4. Click **Save** (`Ctrl+S`).

## Step 2 — Run `setupAutopilot` Once (30 seconds)
1. In the top dropdown next to **Debug**, pick **`setupAutopilot`**.
2. Click **Run**.
3. Google will show *"Authorization required"* → click **Review permissions** → choose `okoli.emeka11@gmail.com` → **Advanced → Go to Emeka Studio Autopilot (unsafe)** → **Allow**. *(This warning appears on every personal self-written Google script because you didn't submit it to the public Google Workspace Marketplace.)*
4. Done. Your **7 Gmail labels** and **1-minute cloud trigger** are now active 24/7.

## Step 3 — Deploy Web App URL for Instant < 3s Stripe & Form Triggers (45 seconds)
1. Click **Deploy → New deployment** (top right).
2. Click the gear icon next to *Select type* → choose **Web app**.
3. Set:
   - **Description:** `Studio Autopilot Webhook`
   - **Execute as:** `Me (okoli.emeka11@gmail.com)`
   - **Who has access:** `Anyone` *(protected by `WEBHOOK_SECRET` inside your script!)*
4. Click **Deploy** and copy the **`Web app URL`** (`https://script.google.com/macros/s/.../exec`).
5. On the left menu, click **Project Settings** (gear icon) → **Script Properties → Add script property**:
   - `WEBHOOK_SECRET` = any random 24+ character secret you invent (save it to paste into Vercel next).
   - *(Optional)* `GITHUB_TOKEN` = a fine-grained GitHub token with `Issues: Read & Write` on `okoliemeka11-collab/home-services-studio` so every positive preview lead automatically opens a `lead-preview` issue for Agent 8!

## Step 4 — Add 3 Env Vars in Vercel (30 seconds)
Go to **Vercel → `home-services-studio` → Settings → Environment Variables** and add:
1. `STRIPE_WEBHOOK_SECRET` = the `whsec_...` secret created for `https://emeka-studio.vercel.app/api/webhooks/stripe`
2. `APPS_SCRIPT_WEBHOOK_URL` = the Web App URL copied from Step 3
3. `APPS_SCRIPT_SECRET` = the exact same `WEBHOOK_SECRET` value from Step 3

Click **Redeploy** on the latest deployment (or push any commit). You can verify live health anytime at:
- `https://emeka-studio.vercel.app/api/webhooks/stripe` → `"configured": true`
- `https://emeka-studio.vercel.app/api/intake` → `"autopilot_configured": true`

---

## Safe Verification Test (Zero Risk)
1. Re-send a test email from `fairchase.creditcontrol@gmail.com` to `okoli.emeka11@gmail.com` saying:
   `Could I get a preview here's my website` (with no link).
2. Within **60 seconds**, without touching anything, an actual **sent reply** will land in `fairchase.creditcontrol@gmail.com` asking for the missing URL.
3. Run `npm run test:autopilot` anytime after editing `studio-autopilot.gs` (23 automated assertions covering Emeka's exact email, FormSubmit, buyers, objections, GoDaddy/Namecheap/Cloudflare DNS, bounces, opt-outs, 8 newsletter/promo false-positive guards, and 0 em dashes / AI clichés).
