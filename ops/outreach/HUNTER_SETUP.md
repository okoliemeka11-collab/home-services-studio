# Hunter.io Free — 5-Minute Unattended Gmail Setup

Connect **`okoli.emeka11@gmail.com`** to **Hunter.io Free** via official Google OAuth so **Touches 1–4** send automatically at **`7:30 AM` US local time** and **auto-stop immediately** when a prospect replies.

> **Why Hunter.io Free?** Antigravity's background cron agents hard-block `gmail send` for safety. Hunter.io sends natively from your real Gmail inbox via official OAuth — zero passwords shared, zero SMTP setup, `$0` upfront.

---

## Step 1 — Create Free Account & Connect Gmail (2 Mins)
1. Go to [hunter.io](https://hunter.io/) → sign up for a **Free** account (uses your `okoli.emeka11@gmail.com`).
2. Open **Sequences** → **Settings** → **Email Accounts** → **Connect Gmail** (approve Google OAuth).
3. Set daily sending safety cap:
   * **Daily limit:** **`6` emails / day** *(protect personal Gmail until Client #1 pays `$450`, then upgrade to a `$18` secondary lookalike domain + Google Workspace and scale to 30/day)*.
   * **Sending window:** **Tue – Thu**, **`12:30 PM – 2:30 PM UK`** (`7:30–9:30 AM` US Eastern / `6:30–8:30 AM` US Central — avoids `3:00–8:00 PM UK` job-site dead zone).
   * **Tracking:** Turn **OFF open tracking pixels** (improves cold inbox placement!). Keep **plain text** mode ON.

---

## Step 2 — Create Your 4-Touch Sequence (2 Mins)
In Hunter **Sequences → New Sequence**, add 4 steps using the exact merge columns from `ops/outreach/hunter-batch-XX.csv`:

* **Step 1 (Day 0 — Initial Touch, ZERO Links):**
  * **Subject:** `{{subject}}`
  * **Body:**
    ```
    {{email_1_body}}
    ```
* **Step 2 (Wait 4 Days, Same Thread):**
  * **Body:**
    ```
    Hey {{first_name}}, wanted to check back once in case you were out on jobs. Happy to send that screenshot or quick mockup over if you'd like to see it.

    Emeka
    ```
* **Step 3 (Wait 4 Days, Same Thread):**
  * **Body:**
    ```
    Hey {{first_name}}, only reason I mentioned {{custom_bug}} is that when people pull up Google Maps on a phone, they usually tap the next company pretty fast if the top screen acts up. Let me know if you want to take a look at what I put together.

    Emeka
    ```
* **Step 4 (Wait 6 Days, Same Thread):**
  * **Body:**
    ```
    Hey {{first_name}}, no worries at all if you're already sorted on the website side. I'll leave you to it, hope the rest of the month treats you well.

    Emeka
    ```

*(Confirm **"Stop sending follow-ups when a recipient replies"** is checked!)*

---

## Step 3 — Upload `hunter-batch-02.csv` (1 Min)
1. Click **Audience → Add recipients → Import from CSV**.
2. Upload **`ops/outreach/hunter-batch-02.csv`** (`25` pre-verified FL & TX leads, pre-split **~70% `control` / 30% `challenger`** by Agent 11).
3. Map CSV columns to custom attributes (`email`, `first_name`, `company`, `subject`, `email_1_body`, `custom_bug`, `experiment_variant`).
4. Review 2 sample previews (confirm ZERO URLs in Step 1!) → click **Launch Sequence** starting **Wednesday, Jan 6**.

*(Every Sunday at `10:00 AM UK`, Agent 7 appends fresh audited US leads and outputs `hunter-batch-XX.csv` — just drag it into Hunter once a week!)*
