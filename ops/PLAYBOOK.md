# Async Operations Playbook (Zero Phone Calls · 3–5 hrs/week)

## 1. Research-Backed Permission-First Outreach System

### Email #1 — Initial Touch (ZERO links, <50 words, plain text)
> **Subject:** `[lowercase customer-style issue]` *(e.g., `broken call link on Anthonys Air mobile site`)*
>
> Hi [Name / Team],
>
> [1 real live mobile flaw observed at 390×844] — [how it costs urgent calls / makes homeowners bounce].
>
> No charge to look — mind if I send a cleaner mobile preview over?
>
> Best,
> Emeka

* **Deliverability & Timing Rules:**
  * **Now (`$0` Upfront Mode):** Cap at **5–6 cold emails/day** from `okoli.emeka11@gmail.com`. Use **Gmail Schedule Send (UK time)** so emails arrive at **7:30 AM US local time** on **Tue / Wed / Thu**: **`12:30 PM UK`** for NC (US Eastern) and **`1:30 PM UK`** for Nashville/TN (US Central). Avoid **`3:00 PM – 8:00 PM UK`** (`10 AM – 2 PM` US job-site dead zone). Backup late window: **`10:00 PM UK`** (NC) / **`11:00 PM UK`** (TN). *(During the brief ~2–3 week March/late-October DST mismatch windows, subtract 1 hr UK time: `11:30 AM UK` NC / `12:30 PM UK` TN.)*
  * **After Client #1 (`$450` paid):** Reinvest **`$18`** (`~$12` lookalike sending domain + `$6/mo` Google Workspace with SPF/DKIM/DMARC, warmed 14 days) to protect your personal Gmail and scale safely to **30/day**.
  * **Never drop a link in Touch #1.**

### Day 2–3 Facebook / Instagram DM Double-Tap (For Generic `info@`/`service@` Inboxes)
Office managers often filter generic inboxes. Pair them with a short `<35`-word DM to reach the owner directly:
> *"Hey [Name/Team]! Sent a quick email earlier — heads-up on phones [specific bug]. No charge to look, mind if I drop a cleaner preview link here?"*

### Full 4-Touch Email Sequence (Over 14 Days — Always Same Thread, Zero Links)
* **Touch 1 (Day 1 — `12:30 PM UK` NC / `1:30 PM UK` TN):** Upgraded `<50`-word Email #1.
* **Touch 2 (Day 4 — Same Thread):** *"Hey [Name / Team], just floating this up in case you were out on jobs. Still happy to send that cleaner mobile preview link over — no charge to look."*
* **Touch 3 (Day 8 — Same Thread):** *"Hey [Name / Team], quick reason I flagged [bug]: most homeowners searching Google Maps on a phone tap the next company within 3 seconds if the call button or top screen breaks. Want me to send over the cleaner mockup?"*
* **Touch 4 (Day 14 — Polite Breakup):** *"Hey [Name / Team], assuming a website refresh isn't a priority right now — totally understand with the busy season. I won't bug you again, best of luck this year!"*

### Email #2 — Preview Delivery (ONLY after they reply "Sure!" — With Before/After Screenshot!)
Attach a **side-by-side Before (`390×844` old broken site) vs. After (`390×844` new flagship preview)** mobile screenshot right alongside the live link (100% camera-free & voice-free!). Generate it in 10 seconds:
```powershell
npm run capture:before-after -- --slug <slug> --after-url https://emeka-studio.vercel.app/preview/<slug>
```
*(Outputs `ops/screenshots/before-after/<slug>-comparison.png`, reusing any pre-captured `ops/screenshots/before/<slug>.png` automatically.)*

> Hi [Name],
>
> Here's the live preview I put together for [Business Name] — try opening it on your phone (I also attached a quick before/after phone screenshot):
> **[https://emeka-studio.vercel.app/preview/slug]**
>
> What I fixed:
> - Instant 1-tap click-to-call bar & clear quote button right at the top on mobile
> - Your Google reviews & services front and center
> - Working free-quote form routed straight to your inbox
>
> If you'd like to use it, I can launch it on your domain in 48 hours for **$450 flat** (plus **$49/month** for hosting and any future text/photo edits — cancel anytime, and you keep 100% ownership of your domain).
>
> Want me to tweak any wording, services, or photos first? Just reply with your notes.
>
> Best,
> Emeka

---

## 2. Async Objection Handling (Copy-Paste Replies)

* **"Can you change X / add our own truck photos?"**
  > *"Absolutely — reply with the photos or wording you want and I'll update the preview link today so you can see it before paying a dime."*
* **"Do I own my domain?"**
  > *"100% yes. Your domain stays in your own account (GoDaddy, Namecheap, etc.) — we just point two DNS records to the new site."*
* **"Can we hop on a quick call?"**
  > *"I keep everything over email so I can keep the price at $450 instead of agency rates and get changes done fast around your job schedule — happy to answer any question right here!"*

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
