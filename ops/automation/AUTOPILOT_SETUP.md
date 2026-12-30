# 3-Minute Setup: 7-Pillar Gemini 2.5 Flash Hybrid Cloud Autopilot

Turns Emeka Okoli Studio into a **100% cloud-first, 24/7 autonomous system** with **zero Windows shell denials**, **zero laptop uptime**, **prompt-injection defense**, **3-tier confidence gating**, **DLQ quarantine**, **circuit-breaker fallback**, and a **daily `09:00 UK` heartbeat**.

---

## Screen 1 of 3 — Free Gemini 2.5 Flash API Key (Google AI Studio · 30s)
1. In your open tab [aistudio.google.com](https://aistudio.google.com), click **Get API key** (bottom left) → **Create API key**.
2. Copy the key (`AIza...`) into a temporary note — **do not paste it into chat or git.**

## Screen 2 of 3 — Paste & Authorize Cloud Autopilot (Google Apps Script · 90s)
1. Open [script.google.com](https://script.google.com) signed in as `okoli.emeka11@gmail.com` → **New project** → rename to `Emeka Studio Autopilot`.
2. Replace `myFunction()` with the full contents of **[studio-autopilot.gs](./studio-autopilot.gs)** and save (`Ctrl+S`).
3. On the left menu, click **Project Settings** (gear icon) → **Script Properties** and add:
   - `GEMINI_API_KEY` = your `AIza...` key from Screen 1
   - `WEBHOOK_SECRET` = any random 24+ character secret you invent (save for Screen 3)
   - *(Optional)* `GITHUB_TOKEN` = fine-grained GitHub token with `Issues: Read & Write` on `okoliemeka11-collab/home-services-studio` (auto-opens `lead-preview` issues)
4. Back in the Editor, pick **`setupAutopilot`** in the top dropdown → click **Run** → approve permissions (**Advanced → Go to Emeka Studio Autopilot (unsafe) → Allow**).
   - Creates all **9 Gmail labels** (`Studio/Processed`, `Needs-Preview`, `Needs-Review`, `Ready-To-Buy`, `Paid-Setup`, `Bounced`, `Opt-Out`, `Sent-Auto`, `DLQ-Review`).
   - Installs **2 cloud triggers**: `pollInboxAndOutbox` (every **1 min**) + `dailyHealthDigest` (**09:00 UK daily**).
5. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me (okoli.emeka11@gmail.com)`
   - **Who has access:** `Anyone` *(authenticated by `WEBHOOK_SECRET`)*
   - Copy the **`Web app URL`** (`https://script.google.com/macros/s/.../exec`).

## Screen 3 of 3 — Wire 3 Vercel Env Vars (30s)
Open **Vercel → `home-services-studio` → Settings → Environment Variables**, add:
- `STRIPE_WEBHOOK_SECRET` = Sandbox `whsec_...` for `https://emeka-studio.vercel.app/api/webhooks/stripe`
- `APPS_SCRIPT_WEBHOOK_URL` = your Web App URL from Screen 2
- `APPS_SCRIPT_SECRET` = the exact same `WEBHOOK_SECRET` from Screen 2

Redeploy once, then verify `https://emeka-studio.vercel.app/api/health` shows:
- `"webhook_configured": true`
- `"intake_autopilot_configured": true`

---

## Automated Health & Regression Checks
- **GitHub Actions (Cloud Linux):** `.github/workflows/ci-and-health.yml` runs on every push and daily at `08:30 UTC`; `sunday-ops.yml` runs every Sunday at `10:00 UTC`.
- **Local Eval Suite:** `npm run test:autopilot` runs **38+ deterministic + adversarial Gemini/injection/DLP/circuit-breaker/dedupe assertions** against the exact `studio-autopilot.gs` code.
