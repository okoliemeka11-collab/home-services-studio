# ManyChat Free + Meta Business Suite + Fieldward Social DM System

100% official Meta API workflow at **£0/mo** with zero bot ban risk.

> **Why ManyChat Free instead of Meta Business Suite Native Automations?**
> On a UK Business Portfolio, Meta Business Suite restricts native Inbox automations (`"Due to regional privacy rules, some Inbox features and messaging-related insights may be unavailable"`): `Comment to message` and `Custom keywords` do not appear, and native `Auto-reply` fails to save with a GraphQL server error (`biz_inbox_automation_rule_mutation`). **ManyChat Free** uses the official Meta Graph API and works cleanly in the UK for both Instagram and Facebook Messenger.
>
> **Scale Trigger:** Upgrade to **ManyChat Pro** (`$15/mo`) once inbound exceeds **20 active contacts/month** (Free cap is `25/month`) or after Client #1 pays `$450+`. Upgrading unlocks `"All Posts or Reels"` comment triggers and removes the watermark.

---

## 1. Live Brand Profiles (Unified Fieldward Identity)
* **Instagram:** `@getfieldward` (`https://www.instagram.com/getfieldward/`)
  * Category: `Web designer`
  * Grid: 4 clean Fieldward posts (all captions updated to `getfieldward.com`; stale `EMEKA OKOLI STUDIO` Post #5 deleted)
  * Pending user-only updates: Bio Link (`https://getfieldward.com/?utm_source=instagram&utm_medium=bio` in the IG mobile app; desktop editing is blocked) and Display Name (`Fieldward | Websites for Trades` after Meta's 14-day cooldown resets)
* **Facebook Page:** `profile.php?id=61598343473083` (`asset_id=1488657474340006`)
  * Category: `Web designer` / `Marketing agency`
  * Price Range: Cleared (`Not applicable`; `£` badge removed)
  * Action Button (`Learn more`): `https://getfieldward.com/?utm_source=facebook&utm_medium=profile_button`
  * About Links: `https://getfieldward.com/` · `https://www.instagram.com/getfieldward/` · `okoli.emeka11@gmail.com`
  * Pinned Post: Fresh `fb-flagship-portfolio-1200x1200.png` showcase (`getfieldward.com/?utm_source=facebook&utm_medium=pinned_post`)
  * Pending user-only password prompt: Page Name (`Fieldward`) and Username (`getfieldward`, confirmed available) require password confirmation in `Page Settings -> Page Setup`

---

## 2. Inbound DM Automation — ManyChat Free (`fb6222053`, 2 Connected Channels, `0/25` Contacts)
Connected via official Meta OAuth: **Instagram (`@getfieldward`)** and **Facebook Messenger (`Emeka Okoli Studio` / ID `1488657474340006`)**.

Active **LIVE** flows (3 of 4 Free-tier slots used; `Instagram Default Reply` remains **STOPPED**):
1. **`IG DM - PREVIEW`** (`LIVE`) -> Direct DM keyword trigger (`PREVIEW` / `DEMO`) -> sends `https://getfieldward.com/?utm_source=instagram&utm_medium=dm_keyword` + invites site/city + email.
2. **`IG Comment - Before & After PREVIEW`** (`LIVE`) -> Comment-to-DM on newest live post (`/p/DhnSNO9mdqo/`, keywords `PREVIEW`, `DEMO`) -> sends `https://getfieldward.com/?utm_source=instagram&utm_medium=comment_dm`.
3. **`FB Messenger - PREVIEW`** (`LIVE`) -> Facebook Comment-to-DM on pinned Fieldward showcase post (`122098096887611449`, keywords `PREVIEW`, `DEMO`) -> private reply with `https://getfieldward.com/?utm_source=facebook&utm_medium=comment_dm`.

---

## 3. Outbound Hybrid Workflow (Facebook-First, 5 DMs/Day Meta-Safe Cap)
US trade owners live on **Facebook Pages (`60.2%` of our scraped prospects)** vs. Instagram (`4.5%`).
* Our Mon/Wed/Fri GitHub Actions pipeline (`scripts/audit-pending-leads.mjs` + `scripts/outreach-pipeline.mjs`) automatically scrapes Facebook/Instagram URLs from prospect websites and builds:
  * `ops/outreach/social-dm-queue.json` (structured queue for `sendDailySocialDmDigest()` in `ops/automation/studio-autopilot.gs`)
  * `ops/outreach/social-dm-queue.md` (5-lead daily checklist with 1-tap `m.me/` Messenger links, warm-up cue, zero-link DM #1, and ready DM #2 preview link `https://getfieldward.com/preview/<slug>`)
* **Daily Execution:**
  * Run `sendDailySocialDmDigest()` on a daily Apps Script clock trigger for a 1-tap mobile email digest, **or** say `"send today's 5 DMs"` in chat for paced browser dispatch.
  * Strict Meta safety rules: **max 5 DMs/day**, spaced ~5 minutes apart, **0 links in DM #1**, skip anyone who already replied by email.

---

## 4. Spaced Cross-Posting Schedule (Meta Business Suite Planner)
All 3 Week 02 posts scheduled to **both Facebook & Instagram** (Europe/London):
* **Tue, Jan 5, 2027 · `1:00 PM UK` (`8:00 AM` US East):** Reel #1 (`reel-1-roast-makeover.mp4` + custom cover)
* **Thu, Jan 7, 2027 · `1:00 PM UK`:** Before/After Carousel (`slide-1`, `slide-2`, `slide-3`)
* **Sat, Jan 9, 2027 · `3:00 PM UK` (`10:00 AM` US East):** Reel #2 (`reel-2-3-second-rule.mp4` + custom cover)
