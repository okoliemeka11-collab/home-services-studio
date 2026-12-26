# Async Operations Playbook (Zero Phone Calls · 3–5 hrs/week)

## 1. Permission-First Outreach Scripts

### Email #1 — Initial Touch (ZERO links, <55 words, plain text)
> **Subject:** Quick question about [Business Name]'s site
>
> Hi [Name / Team],
>
> Saw [Business Name] has [X]+ great reviews in [City], but when I checked your website on mobile, [1 specific real flaw—e.g., the phone number isn't clickable / the text cuts off on phones].
>
> I put together a cleaner mobile layout for you—mind if I send the preview link over? No pressure at all.
>
> Best,
> Emeka

* **Deliverability Rule:** Send max **5–8 cold emails/day** from `okoli.emeka11@gmail.com` (Tue–Thu preferred). Never drop a `.vercel.app` link in Email #1.

### Facebook / Instagram DM Variant (Zero Spam-Filter Risk)
> *"Hey [Business Name]! Great work on your recent [City] projects. Quick question—I noticed your website is a bit tough to use on mobile, so I mocked up a faster version with click-to-call and a quote form. Mind if I drop the preview link here?"*

### Day 3–4 Follow-Up Bump (Reply in same thread)
> *"Hey [Name], just floating this up in case you were out on jobs—still happy to send that preview link over if you'd like to take a quick look."*

### Email #2 — Preview Delivery (ONLY after they reply "Sure!")
> Hi [Name],
>
> Here's the live preview I put together for [Business Name]—try opening it on your phone:
> **[https://your-studio.vercel.app/preview/slug]**
>
> What I updated:
> - Instant 1-tap click-to-call bar at the top & bottom on mobile
> - Your Google reviews & services front and center
> - Working free-quote form routed straight to your inbox
>
> If you'd like to use it, I can launch it on your domain in 48 hours for **$450 flat** (plus **$49/month** for hosting and any future text/photo edits—cancel anytime, and you keep 100% ownership of your domain).
>
> Want me to tweak any wording, services, or photos first? Just reply with your notes.
>
> Best,
> Emeka

---

## 2. Async Objection Handling (Copy-Paste Replies)

* **"Can you change X / add our own truck photos?"**
  > *"Absolutely—reply with the photos or wording you want and I'll update the preview link today so you can see it before paying a dime."*
* **"Do I own my domain?"**
  > *"100% yes. Your domain stays in your own account (GoDaddy, Namecheap, etc.)—we just point two DNS records to the new site."*
* **"Can we hop on a quick call?"**
  > *"I keep everything over email so I can keep the price at $450 instead of agency rates and get changes done fast around your job schedule—happy to answer any question right here!"*

---

## 3. "First-Yes" Launch Checklist (15 Minutes Total)

1. **Create Stripe Account & 2 Payment Links** (at `dashboard.stripe.com`):
   * Link 1: **Website Makeover Setup — \$450** (one-time)
   * Link 2: **Hosting & Care Plan — \$49/month** (recurring subscription)
2. **Send the \$450 link** via email. Once paid:
3. **Set up their live quote form (2 mins):** Create a free form endpoint at [Web3Forms](https://web3forms.com/) or [Formspree](https://formspree.io/) pointing to the client's email and paste the URL into `formEndpoint` in their prospect file.
4. **Export standalone client site:**
   ```powershell
   npm run export-client -- <slug>
   ```
   Push `exports/<slug>` to a new private GitHub repo, import it in Vercel, and add their custom domain.
5. **Send registrar DNS instructions:** Tell Antigravity *"Write 3-step DNS instructions for GoDaddy/Namecheap to point [domain.com] to Vercel"* and paste into email.
6. **Verify live + send \$49/mo subscription link** + ask for a 2-sentence testimonial!

---

## 4. Low-Maintenance Weekly Routine (Once Busy: 3–5 hrs/week)

* **Tuesday (30 mins):** Check Gmail replies, send Day-3 follow-ups, send 5–8 staged Email #1 drafts.
* **Thursday (30 mins):** Check replies, send 5–8 more drafts or FB/IG DMs.
* **Weekend Block (2–3 hrs):** Let Antigravity build on-demand previews for anyone who replied *"Sure!"* and audit the next batch of 15 prospects.
