# Fieldward £0/mo Automated Outreach & Instant Preview Setup (10 Minutes)

Everything in your codebase, GitHub Actions, and dynamic preview engine (`https://getfieldward.com/preview/<slug>`) is **already built and live**. Do these 3 short steps once, and your £0/mo outreach engine runs 24/7 in Google's cloud.

> **Why dedicated outreach Gmails?** Cold email never touches `okoli.emeka11@gmail.com` or `getfieldward.com`. If a new free Gmail ever gets throttled, your primary Stripe/autopilot inbox and brand domain remain 100% untouched.

---

## Step 1 — Create 3 Dedicated Free Outreach Gmail Accounts (4 mins)
1. Create 3 clean free Gmail accounts (e.g. `emeka.fieldward1@gmail.com`, `emeka.fieldward2@gmail.com`, `emeka.fieldward3@gmail.com`).
2. Add a simple real display name (**Emeka Okoli**) and matching photo on each.
3. Optional but recommended: connect each one to a free **TrulyInbox** account (10 free warmup emails/day forever, no credit card) so inbox placement stays strong during Weeks 1 to 2.

---

## Step 2 — Install the 4-Touch Drip + Instant Preview Closer in Each Gmail (4 mins)
For **each** of the 3 outreach Gmail accounts:
1. Open [script.google.com](https://script.google.com) signed into that outreach Gmail and click **New Project**.
2. Paste the entire contents of **`ops/automation/outreach-drip.gs`** into `Code.gs` and Save.
3. Open **Project Settings > Script Properties** and add:
   - `SENDER_SLOT` = `1` (for Gmail #1), `2` (for Gmail #2), or `3` (for Gmail #3)
   - `PRIMARY_ALERT_EMAIL` = `okoli.emeka11@gmail.com`
   - `SENDER_FIRST_NAME` = `Emeka`
   - `PAUSE_SENDING` = `false` *(flip to `true` anytime for an instant kill switch)*
4. Back in the editor, select **`installOutreachDrip`** and click **Run** (approve permissions).

What happens automatically from that second on:
- **Week 1:** `6` total sends/day per Gmail (`18/day` total across 3 accounts)
- **Week 2:** `12` total sends/day per Gmail (`36/day` total)
- **Week 3+:** `18` total sends/day per Gmail (`54/day` total, `~1,100+/mo`)
- Sends **Mon to Fri, 7:00 AM to 10:30 AM US local time** with randomized human spacing.
- **Touches 1 to 4** stay inside the same thread and **auto-stop immediately** on any reply, opt-out, or bounce.
- Any positive reply (`"Sure"`, `"Send it"`, `"Interested"`) receives an **instant `<5`-minute email** containing their live branded preview (`https://getfieldward.com/preview/<slug>`), Founding Rate pricing (`$450` + `$49/mo` / `$995` Growth), and personalized Stripe Checkout link.
- Daily **`09:00 UK` heartbeat** emails your primary inbox (`okoli.emeka11@gmail.com`) with live counts.

---

## Step 3 — Add Optional Free No-Card GitHub Secrets for Automatic Weekly Lead Discovery (2 mins)
In your GitHub repo **Settings > Secrets and variables > Actions**, add whichever free no-card keys you want (the Sunday workflow automatically uses `--offline` mode until they are set):
- **`SERPER_API_KEY`**: Free **2,500 Google SERP queries** at [serper.dev](https://serper.dev) (detects contractors actively paying for Google Ads)
- **`APIFY_TOKEN`**: Free **`$5/mo` recurring credits** at [apify.com](https://apify.com) (pulls ~1,200 independent Google Maps shops/month)
- **`REOON_API_KEY`**: Free **20 verifications/day forever** at [reoon.com](https://www.reoon.com) (blocks dead addresses for `<1%` bounce rate)
- **`GEMINI_API_KEY`**: Free tier key for polishing raw flaw notes into natural plain English

---

## Days 1 to 14 Warmup Bridge (<10 mins/week)
While your 3 outreach Gmails ramp safely during Weeks 1 to 2, work **`ops/outreach/contact-form-queue.md`**. It holds your top 10 highest-urgency no-email leads (starting with live crashed sites like Double L Plumbing HTTP 500) with ready copy-paste messages and live preview URLs. Contact forms average **5% to 15%+ replies** with zero email warmup needed.

---

## Client #1 Reinvestment Trigger (`$450` -> 5 to 15 Clients/Month)
The moment your first real setup payment lands on Stripe, **`studio-autopilot.gs`** appends a `[Scale Trigger]` reminder to your owner email:
- Reinvest **`~£62/mo`** into **Smartlead Base (`$39/mo`) + 6 SmartSenders Google Workspace mailboxes (`$27/mo`) + 2 secondary `.com` domains** to scale seamlessly from 2 to 4 clients/month into 5 to 15 clients/month.
