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

---

## 2. Async Objection Handling (Copy-Paste Replies)

* **"Can you change X / add our own truck photos?"**
  > *"Absolutely — reply with the photos or wording you want and I'll update the preview link today so you can see it before paying a dime."*
* **"Do I own my domain?"**
  > *"100% yes. Your domain stays in your own account (GoDaddy, Namecheap, etc.) — we just point two DNS records to the new site."*
* **"Why only $450? What's the catch?"**
  > *"Fair question. I work solo with no office rent or sales reps, and I make my steady income from the $49/month hosting and care plan once you're happy with the site. Your domain stays in your own account the whole time, so there's zero lock-in."*
* **"Can we hop on a quick call?"**
  > *"I handle everything over email so I can keep the setup at $450 instead of agency rates and get changes turned around fast around your job schedule. Happy to answer any question right here!"*

---

## 3. "First-Yes" Launch & Reinvestment Checklist (20 Minutes Total)

1. **Create Stripe Account & 2 Payment Links** (at `dashboard.stripe.com`):
   * Link 1: **Website Makeover Setup — \$450** (one-time)
   * Link 2: **Hosting & Care Plan — \$49/month** (recurring subscription)
2. **Send the \$450 link** via email. Once paid:
3. **Set up their live quote form (2 mins):** Create a free form endpoint at [Web3Forms](https://web3forms.com/) or [Formspree](https://formspree.io/) pointing to the client's email and paste the URL into `formEndpoint`.
4. **Export standalone client site:**
   ```powershell
   npm run export-client -- <slug>
   ```
   Push `exports/<slug>` to a new private GitHub repo, import it in Vercel, and add their custom domain.
5. **Send registrar DNS instructions:** Tell Antigravity *"Write 3-step DNS instructions for GoDaddy/Namecheap to point [domain.com] to Vercel"* and paste into email.
6. **Verify live + send \$49/mo subscription link** + ask for a 2-sentence testimonial!
7. **Reinvest `$18` for Scale:** Buy a secondary lookalike sending domain (`~$12/yr`) + Google Workspace inbox (`~$6/mo`), add SPF/DKIM/DMARC DNS records, warm 14 days, and scale outbound safely from 6/day → 30/day without touching your personal Gmail.

---

## 4. Low-Maintenance Weekly Routine (Once Busy: 3–5 hrs/week)

* **Tuesday (20 mins):** Check Gmail replies, Schedule Send 6 Day-1 emails (**`12:30 PM UK`** NC / **`1:30 PM UK`** TN), send Day 4/8/14 follow-ups.
* **Wednesday/Thursday (20 mins):** Send Day 2–3 FB/IG DM double-taps + next 6 scheduled emails.
* **Weekend Block (2–3 hrs):** Let Antigravity build on-demand previews (+ Before/After phone screenshots) for anyone who replied *"Sure!"* and audit the next batch of 20 prospects.
