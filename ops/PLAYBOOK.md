# Async Operations Playbook (Zero Phone Calls · 3–5 hrs/week)

## 1. Research-Backed Permission-First Outreach System

### Email #1 — Initial Touch (ZERO links, <60 words, plain text, 0 em dashes)
> **Subject:** `[lowercase casual issue]` *(e.g., `quick thing on Anthonys Air mobile site`)*
>
> Hi [Name / Team],
>
> Opened [Business Name] on my phone today and caught a quick snag. Right now, [1 specific mobile flaw]. That tends to make [city] callers bounce.
>
> Happy to send a quick mockup of how I'd clean it up. No pressure if you're already set.
>
> Emeka

* **Deliverability & Timing Rules:**
  * **Now (`$0` Upfront Mode):** Cap at **5–6 cold emails/day** from `okoli.emeka11@gmail.com`. Use **Gmail Schedule Send (UK time)** so emails arrive at **7:30 AM US local time** on **Tue / Wed / Thu**: **`12:30 PM UK`** for NC (US Eastern) and **`1:30 PM UK`** for Nashville/TN (US Central). Avoid **`3:00 PM – 8:00 PM UK`** (`10 AM – 2 PM` US job-site dead zone). Backup late window: **`10:00 PM UK`** (NC) / **`11:00 PM UK`** (TN). *(During the brief ~2–3 week March/late-October DST mismatch windows, subtract 1 hr UK time: `11:30 AM UK` NC / `12:30 PM UK` TN.)*
  * **After Client #1 (`$450` paid):** Reinvest **`$18`** (`~$12` lookalike sending domain + `$6/mo` Google Workspace with SPF/DKIM/DMARC, warmed 14 days) to protect your personal Gmail and scale safely to **30/day**.
  * **Never drop a link in Touch #1.**

### Day 2–3 Facebook / Instagram DM Double-Tap (For Generic `info@`/`service@` Inboxes)
Office managers often filter generic inboxes. Pair them with a short `<35`-word human DM (0 em dashes, zero links):
> *"Hey [Name/Team], sent a quick email earlier. Noticed [specific bug] on your mobile site. Happy to drop a quick screenshot here if helpful."*

### Full 4-Touch Email Sequence (Over 14 Days, Same Thread, Zero Links, 0 Em Dashes)
* **Touch 1 (Day 1 · `12:30 PM UK` NC/FL / `1:30 PM UK` TN/TX):** Human peer Email #1 above (or Challenger audit-led screenshot question).
* **Touch 2 (Day 4 · Same Thread):** *"Hey [Name / Team], wanted to check back once in case you were out on jobs. Happy to send that screenshot or quick mockup over if you'd like to see it."*
* **Touch 3 (Day 8 · Same Thread):** *"Hey [Name / Team], only reason I mentioned [bug] is that when people pull up Google Maps on a phone, they usually tap the next company pretty fast if the top screen acts up. Let me know if you want to take a look at what I put together."*
* **Touch 4 (Day 14 · Polite Close, Same Thread):** *"Hey [Name / Team], no worries at all if you're already sorted on the website side. I'll leave you to it, hope the rest of the month treats you well."*

### Email #2 — Preview Delivery (ONLY after they reply "Sure!" — Honest Pricing + Before/After PNG)
Attach a **side-by-side Before (`390×844` current site) vs. After (`390×844` mockup)** mobile screenshot right alongside the live link. Generate it in 10 seconds:
```powershell
npm run capture:before-after -- --slug <slug> --after-url https://emeka-studio.vercel.app/preview/<slug>
```
*(Outputs `ops/screenshots/before-after/<slug>-comparison.png`, reusing any pre-captured `ops/screenshots/before/<slug>.png` automatically.)*

> Hi [Name],
>
> Here's the mockup I put together for [Business Name]. Try opening it on your phone when you get a minute (I also attached a quick before and after screenshot):
> **[https://emeka-studio.vercel.app/preview/slug]**
>
> Main things I cleaned up:
> - Easy tap-to-call button right at the top on mobile
> - Your Google reviews and services front and center
> - Simple quote form that sends straight to your inbox
>
> If you want to put it live on your own domain, it's **$450 flat** (plus **$49/month** for hosting and any small edits down the line). I work solo with no office rent or sales team, which is why I keep the setup fee low instead of charging $3,500 like an agency. You keep full control of your domain and can cancel anytime.
>
> Want me to swap in your own photos or tweak any wording first? Just reply here.
>
> Emeka

### Email #3 — Ready to Buy After Preview ($450 Setup Link, 0 Em Dashes)
> Hi [Name],
>
> Glad you like the preview. Here is the direct Stripe link for the one-time **$450 flat setup fee**:
> **{{setup_link_with_params}}**
> *(Use `?client_reference_id=<slug>&prefilled_email=<email>` so payment reconciles cleanly.)*
>
> Right after you pay, Stripe sends you to a quick 30-second page to share your domain registrar (GoDaddy, Namecheap, etc.). Your domain stays in your own account the whole time. I will email back with two simple DNS records to point it live.
>
> No monthly hosting bill starts until your new site is live on your domain and you are happy with it.
>
> Emeka

### Email #3B — Direct Immediate Buyer From Cold Outreach (Preview + $450 Link Together, 0 Em Dashes)
> Hi [Name],
>
> Appreciate you getting back so fast. Here is the live mockup I put together for [Business Name] (also attached a quick before and after screenshot):
> **[https://emeka-studio.vercel.app/preview/slug]**
>
> I work solo with no office rent or sales team, so it is **$450 flat** to launch it on your own domain, then **$49/month** once it is live for hosting, SSL, and small email updates. You keep full control of your domain and can cancel anytime.
>
> If you want to go straight ahead, here is your direct Stripe link for the **$450 setup**:
> **{{setup_link_with_params}}**
>
> Want any wording or photo swapped first? Just reply here and I will update the preview today.
>
> Emeka

### Email #4 — Post-Payment Launch & DNS Kickoff (0 Em Dashes, No Pressure on $49/mo Yet)
> Hi [Name],
>
> Got your $450 setup payment, thank you. I have exported your standalone site and wired up your quote form to send straight to [leads_email].
>
> Next step to put **[domain.com]** live (takes about 3 minutes in **[registrar]**):
> 1. Log into your **[registrar]** account and open **DNS Settings** for [domain.com].
> 2. Update the **A record** (`@`) to point to `76.76.21.21`.
> 3. Update the **CNAME record** (`www`) to point to `cname.vercel-dns.com`.
>
> Reply "done" once those are saved and I will verify SSL and send a note as soon as everything loads cleanly. No need to touch hosting billing until it is live.
>
> Emeka

### Email #5 — Site Live + $49/mo Hosting Link + Customer Portal (0 Em Dashes)
> Hi [Name],
>
> Your new site is officially live on **[https://domain.com]** with SSL active and your quote form tested.
>
> Whenever you get a minute, here is the link to turn on the **$49/month hosting and care plan** (covers hosting, SSL, uptime checks, and small text or photo edits over email):
> **{{hosting_link_with_params}}**
>
> You can also download receipts, swap cards, or cancel anytime in one click here:
> **{{portal_login_url}}**
>
> If you have been happy with how easy this was, a quick 2-sentence quote I can share on my site would mean a lot. Thanks again for working with me.
>
> Emeka

---

## 2. Async Objection Handling (Copy-Paste Replies)

* **"Can you change X / add our own truck photos?"**
  > *"Absolutely. Reply with the photos or wording you want and I'll update the preview link today so you can see it before paying anything."*
* **"Do I own my domain?"**
  > *"100% yes. Your domain stays in your own account (GoDaddy, Namecheap, etc.). We just point two DNS records to the new site."*
* **"Why only $450? What's the catch?"**
  > *"Fair question. I work solo with no office rent or sales reps, and I make my steady income from the $49/month hosting and care plan once you're happy with the site. Your domain stays in your own account the whole time, so there's zero lock-in."*
* **"Can we hop on a quick call?"**
  > *"I handle everything over email so I can keep the setup at $450 instead of agency rates and get changes turned around fast around your job schedule. Happy to answer any question right here!"*

---

## 3. "First-Yes" Launch & Reinvestment Checklist (Stripe-Integrated)

1. **Stripe Mode Config (`ops/stripe-config.json`):** Starts in `"sandbox"` (`acct_1Us0YLGvE8BH9EdM`) so you can run the full 5-stage test gauntlet with zero real charges. After testing passes, mirror Products/Links/Branding/Portal to `"live"` (`acct_1Us2Q3Gd3cGqHIJC`) and flip `"mode": "live"`.
2. **Idempotency Ledger (`ops/inbox-state.json`):** Agent 8 records every processed Gmail message ID and Stripe Checkout Session ID here so no lead or payment is ever processed twice.
3. **Send Email #3 (or #3B for direct buyers)** with the pre-filled `$450` link (`?client_reference_id=<slug>&prefilled_email=<email>`).
4. **Once `$450` pays (auto-detected by Agent 8 via Stripe `GetCheckoutSessions` or `/thank-you` form):**
   * Set up their live quote form at [Web3Forms](https://web3forms.com/) or [Formspree](https://formspree.io/) pointing to the client's email and paste the URL into `formEndpoint`.
   * Run `npm run export-client -- <slug>`, push `exports/<slug>` to a new private GitHub repo, import in Vercel, and attach their custom domain.
   * Send **Email #4** with their registrar's 3-step DNS records.
5. **Once DNS is verified live:** Update row status in `ops/prospects.csv` to `site_live`. Agent 8 stages **Email #5** with their pre-filled `$49/mo` subscription link + Customer Portal link!
6. **Reinvest `$18` for Scale:** Buy a secondary lookalike sending domain (`~$12/yr`) + Google Workspace inbox (`~$6/mo`), add SPF/DKIM/DMARC DNS records, warm 14 days, and scale outbound safely from 6/day to 30/day without touching your personal Gmail.

---

## 4. Low-Maintenance Weekly Routine (Once Busy: 3–5 hrs/week)

* **Tuesday (20 mins):** Check Gmail replies, Schedule Send 6 Day-1 emails (**`12:30 PM UK`** NC / **`1:30 PM UK`** TN), send Day 4/8/14 follow-ups.
* **Wednesday/Thursday (20 mins):** Send Day 2–3 FB/IG DM double-taps + next 6 scheduled emails.
* **Weekend Block (2–3 hrs):** Let Antigravity build on-demand previews (+ Before/After phone screenshots) for anyone who replied *"Sure!"* and audit the next batch of 20 prospects.
