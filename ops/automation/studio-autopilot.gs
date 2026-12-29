/**
 * Emeka Okoli Studio - 24/7 Cloud Autopilot (Google Apps Script)
 * ------------------------------------------------------------------
 * Runs directly on Google's servers every 60 seconds (even when your laptop is off).
 * Official Google authorization = zero password sharing, zero banned bots.
 *
 * What it automates (<60 seconds response time, ZERO manual clicks):
 *   1. Instant human auto-replies for inbound emails (missing_url, positive_preview,
 *      ready_to_buy, ready_to_buy_immediate, question_objection, paid_setup_onboarding).
 *   2. Outbox auto-sender: polls ops/outbox.json on GitHub and sends bespoke
 *      Email #2 (with Before/After PNG) & Email #5 (hosting link + portal) automatically.
 *   3. Instant Web App webhook (doPost) for Vercel /api/webhooks/stripe (<3s payment DNS email)
 *      and /api/intake (<3s website form confirmation).
 *   4. Strict anti-loop, anti-newsletter, anti-spam & daily quota safety guards.
 *
 * All templates obey ops/VOICE_AND_ANTI_AI_BIBLE.md (0 em dashes, 0 AI cliches).
 */

var AUTOPILOT_CONFIG = {
  STUDIO_EMAIL: "okoli.emeka11@gmail.com",
  STUDIO_NAME: "Emeka Okoli",
  AUTO_SEND_ENABLED: true,
  MAX_DAILY_AUTO_REPLIES: 40,
  OUTBOX_RAW_URL:
    "https://raw.githubusercontent.com/okoliemeka11-collab/home-services-studio/main/ops/outbox.json",
  STRIPE_CONFIG_RAW_URL:
    "https://raw.githubusercontent.com/okoliemeka11-collab/home-services-studio/main/ops/stripe-config.json",
  GITHUB_REPO: "okoliemeka11-collab/home-services-studio",
  // Safe fallback URLs (Sandbox); refreshed automatically from ops/stripe-config.json
  DEFAULT_SETUP_LINK: "https://buy.stripe.com/test_eVqaEXgEQ9MX0pJ6hDcEw00",
  DEFAULT_HOSTING_LINK: "https://buy.stripe.com/test_8x2cN54W8gbl5K3axTcEw01",
  DEFAULT_PORTAL_URL: "https://billing.stripe.com/p/login/test_eVqaEXgEQ9MX0pJ6hDcEw00",
};

var LABELS = {
  PROCESSED: "Studio/Processed",
  NEEDS_PREVIEW: "Studio/Needs-Preview",
  READY_TO_BUY: "Studio/Ready-To-Buy",
  PAID_SETUP: "Studio/Paid-Setup",
  BOUNCED: "Studio/Bounced",
  OPT_OUT: "Studio/Opt-Out",
  SENT_AUTO: "Studio/Sent-Auto",
};

var IGNORED_SENDER_PATTERNS = [
  "noreply",
  "no-reply",
  "donotreply",
  "do-not-reply",
  "notifications@",
  "notification@",
  "newsletter",
  "premierleague.com",
  "canva.com",
  "hunter.io",
  "facebookmail.com",
  "instagram.com",
  "manychat.com",
  "vercel.com",
  "github.com",
  "accounts.google.com",
  "google.com",
  "linkedin.com",
  "twitter.com",
  "x.com",
  "youtube.com",
  "paypal.com",
  "wise.com",
  "reddit.com",
];

// ---------- Pure Helpers (Shared with Node regression test suite) ----------

function extractEmailAddress(fromHeader) {
  if (!fromHeader) return "";
  var angle = String(fromHeader).match(/<([^>]+)>/);
  if (angle && angle[1]) return angle[1].trim().toLowerCase();
  var bare = String(fromHeader).match(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/);
  return bare ? bare[0].toLowerCase() : "";
}

function extractFirstName(fromHeader) {
  if (!fromHeader) return "";
  var raw = String(fromHeader).replace(/<[^>]+>/g, "").replace(/["']/g, "").trim();
  if (!raw) return "";
  // Drop role suffixes like "Emeka at FairChase" or "James from Hunter.io"
  raw = raw.split(/\s+at\s+|\s+from\s+|\s*\|\s*|\s*-\s*/i)[0].trim();
  var first = raw.split(/\s+/)[0] || "";
  if (!first || first.indexOf("@") !== -1) return "";
  if (/^(info|sales|service|support|admin|office|team|hello|contact)$/i.test(first)) return "";
  return first.charAt(0).toUpperCase() + first.slice(1);
}

function sanitizeSlug(raw) {
  return String(raw || "client")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || "client";
}

function buildPersonalizedStripeUrl(baseUrl, slug, email) {
  var base = baseUrl || AUTOPILOT_CONFIG.DEFAULT_SETUP_LINK;
  var params = [];
  if (slug) {
    params.push("client_reference_id=" + encodeURIComponent(sanitizeSlug(slug)));
  }
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    params.push("prefilled_email=" + encodeURIComponent(String(email).trim()));
  }
  if (params.length === 0) return base;
  return base + (base.indexOf("?") === -1 ? "?" : "&") + params.join("&");
}

function extractUrlsFromText(text) {
  if (!text) return [];
  var input = String(text);
  var found = [];
  var seen = {};

  // Match full http(s) URLs first
  var fullMatches = input.match(/https?:\/\/[^\s"'<>)\]]+/gi) || [];
  for (var i = 0; i < fullMatches.length; i++) {
    var clean = fullMatches[i].replace(/[.,;!?]+$/, "");
    var low = clean.toLowerCase();
    // Skip email/signature platform links and our own studio links
    if (
      low.indexOf("emeka-studio.vercel.app") !== -1 ||
      low.indexOf("buy.stripe.com") !== -1 ||
      low.indexOf("billing.stripe.com") !== -1 ||
      low.indexOf("formsubmit.co") !== -1 ||
      low.indexOf("google.com/mail") !== -1
    ) {
      continue;
    }
    if (!seen[low]) {
      seen[low] = true;
      found.push(clean);
    }
  }

  // Strip email addresses before looking for bare domains like "acmeroofing.com"
  var withoutEmails = input.replace(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g, " ");
  var bareMatches =
    withoutEmails.match(/\b(?:www\.)?[a-zA-Z0-9-]{2,}\.(?:com|net|org|co|io|us|biz|info|roofing|plumbing|services|hvac)\b(?:\/[^\s"'<>)\]]*)?/gi) ||
    [];
  for (var j = 0; j < bareMatches.length; j++) {
    var bare = bareMatches[j].replace(/[.,;!?]+$/, "");
    var bareLow = bare.toLowerCase();
    if (
      bareLow === "gmail.com" ||
      bareLow === "yahoo.com" ||
      bareLow === "outlook.com" ||
      bareLow === "hotmail.com" ||
      bareLow === "vercel.app" ||
      bareLow === "stripe.com"
    ) {
      continue;
    }
    var normalized = bare.indexOf("http") === 0 ? bare : "https://" + bare;
    var normLow = normalized.toLowerCase();
    if (!seen[normLow] && !seen[("https://www." + bare).toLowerCase()]) {
      seen[normLow] = true;
      found.push(normalized);
    }
  }

  return found;
}

function parseFormSubmitFields(body) {
  var fields = {};
  var lines = String(body || "").split(/\r?\n/);
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].trim();
    if (!line) continue;
    var m = line.match(/^[-*\s]*([A-Za-z0-9 _\/]+?):\s*(.+)$/);
    if (m) {
      var key = m[1].trim().toLowerCase().replace(/[\s\/]+/g, "_");
      var val = m[2].trim();
      if (val && val !== "Not provided" && val !== "None") {
        fields[key] = val;
      }
    }
  }
  return fields;
}

function hasHeaderValue(headers, name, testFn) {
  if (!headers) return false;
  var target = name.toLowerCase();
  for (var k in headers) {
    if (Object.prototype.hasOwnProperty.call(headers, k) && k.toLowerCase() === target) {
      var val = String(headers[k] || "").trim().toLowerCase();
      if (testFn(val)) return true;
    }
  }
  return false;
}

function shouldIgnoreMessage(msg, studioEmail) {
  var myEmail = String(studioEmail || AUTOPILOT_CONFIG.STUDIO_EMAIL).toLowerCase();
  var fromRaw = String(msg.from || "").toLowerCase();
  var fromEmail = extractEmailAddress(msg.from);
  var subject = String(msg.subject || "").toLowerCase();
  var headers = msg.headers || {};

  // Never reply to self
  if (!fromEmail || fromEmail === myEmail) {
    return { ignore: true, reason: "self_or_empty_sender" };
  }

  // Allow bounces through so classifier can label them (never reply)
  if (fromEmail.indexOf("mailer-daemon") !== -1 || fromEmail.indexOf("postmaster") !== -1) {
    return { ignore: false, reason: "bounce_passthrough" };
  }

  // Allow FormSubmit lead/onboarding notifications through
  if (fromEmail.indexOf("formsubmit.co") !== -1) {
    if (
      subject.indexOf("free website preview request") !== -1 ||
      subject.indexOf("new setup onboarding") !== -1
    ) {
      return { ignore: false, reason: "formsubmit_passthrough" };
    }
    return { ignore: true, reason: "formsubmit_activation_or_other" };
  }

  // Allow Stripe ONLY if completed payment email (never 2FA, password, or invite alerts)
  if (fromEmail.indexOf("stripe.com") !== -1) {
    if (
      subject.indexOf("you received a payment") !== -1 ||
      subject.indexOf("payment received") !== -1
    ) {
      return { ignore: false, reason: "stripe_payment_notification" };
    }
    return { ignore: true, reason: "stripe_system_alert" };
  }

  // Bulk / auto-responder header guards
  if (
    hasHeaderValue(headers, "List-Unsubscribe", function (v) {
      return v.length > 0;
    })
  ) {
    return { ignore: true, reason: "list_unsubscribe_header" };
  }
  if (
    hasHeaderValue(headers, "Precedence", function (v) {
      return v === "bulk" || v === "list" || v === "junk";
    })
  ) {
    return { ignore: true, reason: "bulk_precedence_header" };
  }
  if (
    hasHeaderValue(headers, "Auto-Submitted", function (v) {
      return v.length > 0 && v !== "no";
    })
  ) {
    return { ignore: true, reason: "auto_submitted_header" };
  }

  // Known automated / newsletter / social senders
  for (var i = 0; i < IGNORED_SENDER_PATTERNS.length; i++) {
    var pat = IGNORED_SENDER_PATTERNS[i];
    if (fromEmail.indexOf(pat) !== -1 || fromRaw.indexOf(pat) !== -1) {
      return { ignore: true, reason: "ignored_sender:" + pat };
    }
  }

  return { ignore: false, reason: "human_candidate" };
}

function getRegistrarDnsInstructions(registrar, domain) {
  var d = domain || "yourdomain.com";
  var reg = String(registrar || "Not sure").toLowerCase();

  if (reg.indexOf("godaddy") !== -1) {
    return [
      "1. Log in to GoDaddy, open My Products, and click DNS next to " + d + ".",
      "2. Edit the A record named @ so the Value is 76.76.21.21.",
      "3. Edit the CNAME record named www so the Value is cname.vercel-dns.com.",
    ].join("\n");
  }
  if (reg.indexOf("namecheap") !== -1) {
    return [
      "1. Log in to Namecheap, click Manage next to " + d + ", and open Advanced DNS.",
      "2. Edit the A Record with Host @ and set the Value to 76.76.21.21.",
      "3. Edit the CNAME Record with Host www and set the Target to cname.vercel-dns.com.",
    ].join("\n");
  }
  if (reg.indexOf("cloudflare") !== -1) {
    return [
      "1. Open Cloudflare, select " + d + ", and go to DNS > Records.",
      "2. Add or edit an A record with Name @ pointing to 76.76.21.21 (set Proxy to DNS only / grey cloud).",
      "3. Add or edit a CNAME record with Name www pointing to cname.vercel-dns.com (DNS only / grey cloud).",
    ].join("\n");
  }
  if (reg.indexOf("squarespace") !== -1 || reg.indexOf("google") !== -1) {
    return [
      "1. Log in to Squarespace Domains, select " + d + ", and open DNS > DNS Settings.",
      "2. Point the A record (@) to 76.76.21.21.",
      "3. Point the CNAME record (www) to cname.vercel-dns.com.",
    ].join("\n");
  }
  if (reg.indexOf("wix") !== -1) {
    return [
      "1. Log in to Wix, go to Domains, click the menu next to " + d + ", and choose Manage DNS Records.",
      "2. Under A (Host), set @ to 76.76.21.21.",
      "3. Under CNAME (Aliases), set www to cname.vercel-dns.com.",
    ].join("\n");
  }
  if (reg.indexOf("bluehost") !== -1 || reg.indexOf("hostgator") !== -1) {
    return [
      "1. Log in to your hosting panel, open Domains > " + d + " > DNS / Zone Editor.",
      "2. Update the A record for @ to point to 76.76.21.21.",
      "3. Update the CNAME record for www to point to cname.vercel-dns.com.",
    ].join("\n");
  }
  return [
    "1. Log in where you bought " + d + " and open DNS Settings (or Zone Editor).",
    "2. Update the A record (@) to point to 76.76.21.21.",
    "3. Update the CNAME record (www) to point to cname.vercel-dns.com.",
  ].join("\n");
}

/**
 * Core deterministic classifier.
 * msg = { from, subject, body, headers, threadHasStudioSent, threadHasPreviewLink }
 */
function classifyMessage(msg, config) {
  var cfg = config || {};
  var setupLink = cfg.setup_link_url || AUTOPILOT_CONFIG.DEFAULT_SETUP_LINK;
  var hostingLink = cfg.hosting_link_url || AUTOPILOT_CONFIG.DEFAULT_HOSTING_LINK;
  var portalUrl = cfg.portal_login_url || AUTOPILOT_CONFIG.DEFAULT_PORTAL_URL;

  var ignoreCheck = shouldIgnoreMessage(msg, AUTOPILOT_CONFIG.STUDIO_EMAIL);
  if (ignoreCheck.ignore) {
    return { kind: "ignore", reason: ignoreCheck.reason, shouldReply: false };
  }

  var fromEmail = extractEmailAddress(msg.from);
  var firstName = extractFirstName(msg.from);
  var greeting = firstName ? "Hey " + firstName + "," : "Hi there,";
  var subject = String(msg.subject || "");
  var subjectLow = subject.toLowerCase();
  var body = String(msg.body || "");
  var bodyLow = body.toLowerCase();
  var combined = subjectLow + "\n" + bodyLow;

  // 1. Bounce
  if (fromEmail.indexOf("mailer-daemon") !== -1 || fromEmail.indexOf("postmaster") !== -1) {
    var bouncedMatch = body.match(/delivered to\s+([^\s]+@[^\s]+)/i);
    return {
      kind: "bounce",
      reason: "mailer_daemon",
      bouncedEmail: bouncedMatch ? bouncedMatch[1].replace(/[.,;]+$/, "") : "",
      shouldReply: false,
    };
  }

  // 2. Stripe payment notification email (logged only; Webhook handles instant Email #4)
  if (fromEmail.indexOf("stripe.com") !== -1) {
    return {
      kind: "stripe_payment_alert",
      reason: "stripe_email_alert",
      shouldReply: false,
    };
  }

  // 3. FormSubmit NEW SETUP ONBOARDING
  if (fromEmail.indexOf("formsubmit.co") !== -1 && subjectLow.indexOf("new setup onboarding") !== -1) {
    var onb = parseFormSubmitFields(body);
    var clientEmail = onb.email || "";
    var domain = onb.website_domain || "your domain";
    var registrar = onb.domain_registrar || "Not sure";
    var biz = onb.business_name || "your business";
    var leadsEmail = onb.leads_email || clientEmail || "your email";
    var dnsSteps = getRegistrarDnsInstructions(registrar, domain);
    return {
      kind: "paid_setup_onboarding",
      targetEmail: clientEmail,
      businessName: biz,
      domain: domain,
      registrar: registrar,
      replySubject: "Re: Launching " + biz + " on " + domain,
      replyBody: [
        "Hey there,",
        "",
        "Got your setup details for " + biz + ", thank you. I have prepared your standalone site and set your quote form leads to go to " + leadsEmail + ".",
        "",
        "Next step to put " + domain + " live (takes about 3 minutes in " + registrar + "):",
        dnsSteps,
        "",
        "Reply \"done\" once those are saved and I will verify SSL and confirm as soon as everything loads cleanly. No need to touch hosting billing until it is live.",
        "",
        "Emeka",
      ].join("\n"),
      shouldReply: Boolean(clientEmail),
      label: LABELS.PAID_SETUP,
    };
  }

  // 4. FormSubmit Free Website Preview Request
  if (fromEmail.indexOf("formsubmit.co") !== -1 && subjectLow.indexOf("free website preview request") !== -1) {
    var req = parseFormSubmitFields(body);
    var reqEmail = req.email || "";
    var reqBiz = req.business_name || "your business";
    var reqUrl = req.current_website || "";
    var reqUrls = extractUrlsFromText(reqUrl);
    if (reqUrls.length === 0) {
      return {
        kind: "missing_url",
        targetEmail: reqEmail,
        businessName: reqBiz,
        replySubject: "Re: Your website preview for " + reqBiz,
        replyBody: [
          "Hey there,",
          "",
          "Got your preview request for " + reqBiz + ". Looks like your current website URL wasn't filled in.",
          "",
          "Reply with your website link (or say if you don't have one yet) and I'll put a working mobile mockup together for you.",
          "",
          "Emeka",
        ].join("\n"),
        shouldReply: Boolean(reqEmail),
        label: LABELS.NEEDS_PREVIEW,
      };
    }
    return {
      kind: "positive_preview",
      targetEmail: reqEmail,
      businessName: reqBiz,
      websiteUrl: reqUrls[0],
      replySubject: "Re: Your website preview for " + reqBiz,
      replyBody: [
        "Hey there,",
        "",
        "Got your preview request for " + reqBiz + ". Opening " + reqUrls[0] + " on my phone now and putting together a clean mockup for you.",
        "",
        "I'll email the live preview link over shortly. All over email, no phone calls.",
        "",
        "Emeka",
      ].join("\n"),
      shouldReply: Boolean(reqEmail),
      label: LABELS.NEEDS_PREVIEW,
    };
  }

  // 5. Human qualification check: ignore random personal emails unless replying to us or showing studio intent
  var hasIntentKeyword =
    /\b(preview|mockup|website|web site|redesign|go live|put it live|payment|stripe|invoice|hosting|domain|\$450|450|quote|mobile site|broken link|your email|how much)\b/i.test(
      combined
    );
  if (!msg.threadHasStudioSent && !hasIntentKeyword) {
    return { kind: "ignore", reason: "no_studio_intent", shouldReply: false };
  }

  // 6. Opt-out (NEVER reply)
  if (
    /\b(not interested|unsubscribe|remove me|take me off|stop emailing|stop contacting|no thanks|leave me alone|wrong person)\b/i.test(
      bodyLow
    )
  ) {
    return { kind: "opt_out", reason: "explicit_opt_out", shouldReply: false, label: LABELS.OPT_OUT };
  }

  // Derive slug from URL or sender
  var urls = extractUrlsFromText(body);
  var slugBase = urls.length > 0 ? urls[0].replace(/^https?:\/\/(www\.)?/i, "").split("/")[0] : fromEmail.split("@")[0];
  var slug = sanitizeSlug(slugBase);
  var personalizedSetup = buildPersonalizedStripeUrl(setupLink, slug, fromEmail);
  var personalizedHosting = buildPersonalizedStripeUrl(hostingLink, slug, fromEmail);

  // 7. Post-preview ready_to_buy OR direct cold immediate buyer
  var wantsToPayOrLaunch =
    /\b(let'?s go live|put it live|go ahead|ready to pay|ready to buy|send the payment link|send me the link to pay|send the link|how do i pay|where do i pay|send invoice|want to buy|i want to buy|fix our site now|ready to launch)\b/i.test(
      bodyLow
    );
  var asksPriceToBuy =
    /\bhow much\b/i.test(bodyLow) &&
    /\b(buy|pay|fix|start|cost|launch|go live|sign up)\b/i.test(bodyLow);

  if (wantsToPayOrLaunch || asksPriceToBuy) {
    if (msg.threadHasPreviewLink) {
      return {
        kind: "ready_to_buy",
        targetEmail: fromEmail,
        slug: slug,
        paymentUrl: personalizedSetup,
        replyBody: [
          greeting,
          "",
          "Glad you like the preview. Here is the direct Stripe link for the one-time $450 flat setup fee:",
          personalizedSetup,
          "",
          "Right after you pay, Stripe takes you to a quick 30-second page to share your domain registrar (GoDaddy, Namecheap, etc.). Your domain stays in your own account the whole time. I will email back with two simple DNS records to point it live.",
          "",
          "No monthly hosting bill starts until your new site is live on your domain and you are happy with it.",
          "",
          "Emeka",
        ].join("\n"),
        shouldReply: true,
        label: LABELS.READY_TO_BUY,
      };
    }
    return {
      kind: "ready_to_buy_immediate",
      targetEmail: fromEmail,
      slug: slug,
      websiteUrl: urls[0] || "",
      paymentUrl: personalizedSetup,
      replyBody: [
        greeting,
        "",
        "Appreciate you reaching out. I work solo with no office rent or sales team, so it is $450 flat to redesign and connect your site to your domain, then $49/month once it is live for hosting, SSL, and small updates over email. You keep full control of your domain and can cancel anytime.",
        "",
        urls.length > 0
          ? "I am putting together your quick preview for " + urls[0] + " now so you can see it before paying if you prefer. If you want to lock it in right away, here is the direct Stripe link:"
          : "Reply with your website URL if you want to see a quick preview first. If you want to lock it in right away, here is the direct Stripe link:",
        personalizedSetup,
        "",
        "Emeka",
      ].join("\n"),
      shouldReply: true,
      label: LABELS.READY_TO_BUY,
    };
  }

  // 8. Common async objections
  if (/\b(own my domain|keep my domain|domain ownership|transfer my domain|take my domain)\b/i.test(bodyLow)) {
    return {
      kind: "question_objection",
      objectionType: "domain_ownership",
      targetEmail: fromEmail,
      replyBody: [
        greeting,
        "",
        "100% yes. Your domain stays in your own account (GoDaddy, Namecheap, etc.). We just point two DNS records to the new site.",
        "",
        "Emeka",
      ].join("\n"),
      shouldReply: true,
      label: LABELS.SENT_AUTO,
    };
  }
  if (/\b(what'?s the catch|why only|why is it so cheap|why 450|why \$450|how is it only)\b/i.test(bodyLow)) {
    return {
      kind: "question_objection",
      objectionType: "why_450",
      targetEmail: fromEmail,
      replyBody: [
        greeting,
        "",
        "Fair question. I work solo with no office rent or sales reps, and I make my steady income from the $49/month hosting and care plan once you're happy with the site. Your domain stays in your own account the whole time, so there's zero lock-in.",
        "",
        "Emeka",
      ].join("\n"),
      shouldReply: true,
      label: LABELS.SENT_AUTO,
    };
  }
  if (/\b(quick call|phone call|hop on a call|jump on a call|zoom|google meet|call me|give me a call)\b/i.test(bodyLow)) {
    return {
      kind: "question_objection",
      objectionType: "call_request",
      targetEmail: fromEmail,
      replyBody: [
        greeting,
        "",
        "I handle everything over email so I can keep the setup at $450 instead of agency rates and get changes turned around fast around your job schedule. Happy to answer any question right here!",
        "",
        "Emeka",
      ].join("\n"),
      shouldReply: true,
      label: LABELS.SENT_AUTO,
    };
  }

  // 9. Asking for a preview / saying "Sure!"
  var wantsPreview =
    /\b(preview|mockup|here'?s my website|here is my website|my site|take a look|check out my|sure|yes please|send it|send over|would love to see|interested)\b/i.test(
      bodyLow
    );
  if (wantsPreview || msg.threadHasStudioSent) {
    if (urls.length > 0) {
      return {
        kind: "positive_preview",
        targetEmail: fromEmail,
        slug: slug,
        websiteUrl: urls[0],
        replyBody: [
          greeting,
          "",
          "Got it, thanks. Opening " + urls[0] + " on my phone now and putting together a clean mockup for you.",
          "",
          "I'll email the live preview link over shortly. All over email, no phone calls.",
          "",
          "Emeka",
        ].join("\n"),
        shouldReply: true,
        label: LABELS.NEEDS_PREVIEW,
      };
    }

    // Exact match for Emeka's test: "Could I get a preview here's my website" with NO URL!
    if (wantsPreview) {
      return {
        kind: "missing_url",
        targetEmail: fromEmail,
        replyBody: [
          greeting,
          "",
          "Happy to put a quick preview together for you. Looks like the website link didn't come through in your email.",
          "",
          "Reply with your website URL (and your trade/city if it's not obvious on the page) and I'll get a working mobile mockup over to you.",
          "",
          "Emeka",
        ].join("\n"),
        shouldReply: true,
        label: LABELS.NEEDS_PREVIEW,
      };
    }
  }

  return { kind: "ignore", reason: "unclassified_no_action", shouldReply: false };
}

// ---------- Google Apps Script Runtime Functions ----------

function getOrCreateLabel(name) {
  var existing = GmailApp.getUserLabelByName(name);
  return existing || GmailApp.createLabel(name);
}

function getJsonProp(key, fallback) {
  var raw = PropertiesService.getScriptProperties().getProperty(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (e) {
    return fallback;
  }
}

function setJsonProp(key, value) {
  // Keep arrays bounded so Script Properties stays tiny
  if (Array.isArray(value) && value.length > 300) {
    value = value.slice(value.length - 300);
  }
  PropertiesService.getScriptProperties().setProperty(key, JSON.stringify(value));
}

function checkAndIncrementDailyQuota() {
  var props = PropertiesService.getScriptProperties();
  var today = new Date().toISOString().slice(0, 10);
  var key = "DAILY_SEND_" + today;
  var count = parseInt(props.getProperty(key) || "0", 10);
  if (count >= AUTOPILOT_CONFIG.MAX_DAILY_AUTO_REPLIES) {
    return false;
  }
  props.setProperty(key, String(count + 1));
  return true;
}

function fetchActiveStripeConfig() {
  try {
    var resp = UrlFetchApp.fetch(AUTOPILOT_CONFIG.STRIPE_CONFIG_RAW_URL, {
      muteHttpExceptions: true,
    });
    if (resp.getResponseCode() === 200) {
      var parsed = JSON.parse(resp.getContentText());
      var mode = parsed.mode === "live" ? "live" : "sandbox";
      var env = parsed[mode] || parsed.sandbox || {};
      return {
        mode: mode,
        setup_link_url: env.setup_link_url || AUTOPILOT_CONFIG.DEFAULT_SETUP_LINK,
        hosting_link_url: env.hosting_link_url || AUTOPILOT_CONFIG.DEFAULT_HOSTING_LINK,
        portal_login_url: env.portal_login_url || AUTOPILOT_CONFIG.DEFAULT_PORTAL_URL,
      };
    }
  } catch (e) {
    Logger.log("Stripe config fetch fallback: " + e);
  }
  return {
    mode: "sandbox",
    setup_link_url: AUTOPILOT_CONFIG.DEFAULT_SETUP_LINK,
    hosting_link_url: AUTOPILOT_CONFIG.DEFAULT_HOSTING_LINK,
    portal_login_url: AUTOPILOT_CONFIG.DEFAULT_PORTAL_URL,
  };
}

function maybeOpenGitHubLeadIssue(title, bodyText) {
  var token = PropertiesService.getScriptProperties().getProperty("GITHUB_TOKEN");
  if (!token) return;
  try {
    UrlFetchApp.fetch(
      "https://api.github.com/repos/" + AUTOPILOT_CONFIG.GITHUB_REPO + "/issues",
      {
        method: "post",
        contentType: "application/json",
        headers: {
          Authorization: "Bearer " + token,
          Accept: "application/vnd.github+json",
        },
        payload: JSON.stringify({
          title: title,
          body: bodyText,
          labels: ["lead-preview"],
        }),
        muteHttpExceptions: true,
      }
    );
  } catch (e) {
    Logger.log("GitHub issue create error: " + e);
  }
}

function setupAutopilot() {
  for (var k in LABELS) {
    if (Object.prototype.hasOwnProperty.call(LABELS, k)) {
      getOrCreateLabel(LABELS[k]);
    }
  }
  // Remove any duplicate triggers before creating one clean 1-minute trigger
  var existing = ScriptApp.getProjectTriggers();
  for (var i = 0; i < existing.length; i++) {
    if (existing[i].getHandlerFunction() === "pollInboxAndOutbox") {
      ScriptApp.deleteTrigger(existing[i]);
    }
  }
  ScriptApp.newTrigger("pollInboxAndOutbox").timeBased().everyMinutes(1).create();
  Logger.log("Emeka Okoli Studio Cloud Autopilot installed. Running every 1 minute 24/7.");
}

function pollInboxAndOutbox() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(15000)) {
    return;
  }
  try {
    var stripeCfg = fetchActiveStripeConfig();
    processInboundThreads(stripeCfg);
    processOutbox();
  } finally {
    lock.releaseLock();
  }
}

function processInboundThreads(stripeCfg) {
  var processed = getJsonProp("PROCESSED_MSG_IDS", []);
  var processedSet = {};
  for (var p = 0; p < processed.length; p++) {
    processedSet[processed[p]] = true;
  }

  var threads = GmailApp.search("in:inbox newer_than:2d -label:" + LABELS.PROCESSED, 0, 20);
  var lblProcessed = getOrCreateLabel(LABELS.PROCESSED);

  for (var t = 0; t < threads.length; t++) {
    var thread = threads[t];
    var msgs = thread.getMessages();
    var threadHasStudioSent = false;
    var threadHasPreviewLink = false;

    for (var h = 0; h < msgs.length; h++) {
      var mFrom = extractEmailAddress(msgs[h].getFrom());
      if (mFrom === AUTOPILOT_CONFIG.STUDIO_EMAIL.toLowerCase()) {
        threadHasStudioSent = true;
        if (msgs[h].getPlainBody().indexOf("/preview/") !== -1) {
          threadHasPreviewLink = true;
        }
      }
    }

    var latest = msgs[msgs.length - 1];
    var msgId = latest.getId();
    if (processedSet[msgId]) continue;

    var headers = {};
    var headerNames = ["List-Unsubscribe", "Precedence", "Auto-Submitted"];
    for (var n = 0; n < headerNames.length; n++) {
      try {
        var val = latest.getHeader(headerNames[n]);
        if (val) headers[headerNames[n]] = val;
      } catch (e) {}
    }

    var decision = classifyMessage(
      {
        from: latest.getFrom(),
        subject: latest.getSubject(),
        body: latest.getPlainBody(),
        headers: headers,
        threadHasStudioSent: threadHasStudioSent,
        threadHasPreviewLink: threadHasPreviewLink,
      },
      stripeCfg
    );

    if (decision.label) {
      thread.addLabel(getOrCreateLabel(decision.label));
    }

    if (AUTOPILOT_CONFIG.AUTO_SEND_ENABLED && decision.shouldReply && decision.replyBody) {
      if (checkAndIncrementDailyQuota()) {
        if (decision.targetEmail && extractEmailAddress(latest.getFrom()).indexOf("formsubmit.co") !== -1) {
          GmailApp.sendEmail(
            decision.targetEmail,
            decision.replySubject || "Re: " + latest.getSubject(),
            decision.replyBody
          );
        } else {
          latest.reply(decision.replyBody);
        }
        thread.addLabel(getOrCreateLabel(LABELS.SENT_AUTO));
      } else {
        Logger.log("Daily auto-reply quota reached; skipped reply for " + msgId);
      }
    }

    if (decision.kind === "positive_preview") {
      maybeOpenGitHubLeadIssue(
        "Lead Preview: " + (decision.businessName || decision.targetEmail),
        [
          "Email: " + (decision.targetEmail || ""),
          "Website: " + (decision.websiteUrl || ""),
          "Thread ID: " + thread.getId(),
          "Message ID: " + msgId,
          "Status: Instant <60s ack already sent automatically by Cloud Autopilot.",
        ].join("\n")
      );
    }

    processed.push(msgId);
    processedSet[msgId] = true;
    thread.addLabel(lblProcessed);
  }

  setJsonProp("PROCESSED_MSG_IDS", processed);
}

function processOutbox() {
  if (!AUTOPILOT_CONFIG.AUTO_SEND_ENABLED) return;
  var sentIds = getJsonProp("SENT_OUTBOX_IDS", []);
  var sentSet = {};
  for (var i = 0; i < sentIds.length; i++) sentSet[sentIds[i]] = true;

  var resp = UrlFetchApp.fetch(AUTOPILOT_CONFIG.OUTBOX_RAW_URL + "?t=" + Date.now(), {
    muteHttpExceptions: true,
  });
  if (resp.getResponseCode() !== 200) return;

  var outbox = JSON.parse(resp.getContentText());
  var items = outbox.items || [];
  for (var j = 0; j < items.length; j++) {
    var item = items[j];
    if (!item || !item.id || sentSet[item.id]) continue;
    if (!item.to || !item.body) continue;
    if (!checkAndIncrementDailyQuota()) break;

    var options = {};
    if (item.attachment_url) {
      try {
        var imgResp = UrlFetchApp.fetch(item.attachment_url, { muteHttpExceptions: true });
        if (imgResp.getResponseCode() === 200) {
          options.attachments = [imgResp.getBlob()];
        }
      } catch (e) {
        Logger.log("Outbox attachment skipped: " + e);
      }
    }

    if (item.thread_id) {
      try {
        var th = GmailApp.getThreadById(item.thread_id);
        if (th) {
          th.reply(item.body, options);
          th.addLabel(getOrCreateLabel(LABELS.SENT_AUTO));
          sentIds.push(item.id);
          sentSet[item.id] = true;
          continue;
        }
      } catch (e) {
        Logger.log("Thread reply fallback to sendEmail: " + e);
      }
    }

    GmailApp.sendEmail(item.to, item.subject || "Your website preview", item.body, options);
    sentIds.push(item.id);
    sentSet[item.id] = true;
  }

  setJsonProp("SENT_OUTBOX_IDS", sentIds);
}

/**
 * Instant Web App endpoint called by Vercel (/api/webhooks/stripe & /api/intake)
 */
function doPost(e) {
  try {
    var payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var expectedSecret = PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!expectedSecret || payload.secret !== expectedSecret) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var stripeCfg = fetchActiveStripeConfig();
    var evt = payload.event_type || "";

    if (evt === "stripe_setup_paid" && payload.customer_email) {
      var name = payload.customer_name ? payload.customer_name.split(" ")[0] : "there";
      var biz = payload.business_name || payload.slug || "your site";
      var dom = payload.website_domain || "your domain";
      var bodySetup = [
        "Hey " + name + ",",
        "",
        "Got your $450 setup payment for " + biz + ", thank you. I have started preparing your standalone site now.",
        "",
        "If you haven't filled in the quick registrar form yet, just reply here with which registrar holds " + dom + " (GoDaddy, Namecheap, Cloudflare, etc.) and the email where quote leads should go.",
        "",
        "I'll email your exact 3-step DNS instructions next. No hosting bill starts until your site is live.",
        "",
        "Emeka",
      ].join("\n");
      GmailApp.sendEmail(payload.customer_email, "Got your payment - next step for " + dom, bodySetup);
      GmailApp.sendEmail(
        AUTOPILOT_CONFIG.STUDIO_EMAIL,
        "PAID SETUP ($450): " + biz + " (" + dom + ")",
        "Session: " + (payload.session_id || "") + "\nCustomer: " + payload.customer_email + "\nSlug: " + (payload.slug || "") + "\nInstant Email #4 confirmation sent automatically."
      );
      return ContentService.createTextOutput(JSON.stringify({ ok: true, handled: evt })).setMimeType(
        ContentService.MimeType.JSON
      );
    }

    if (evt === "stripe_hosting_paid" && payload.customer_email) {
      var hName = payload.customer_name ? payload.customer_name.split(" ")[0] : "there";
      var bodyHost = [
        "Hey " + hName + ",",
        "",
        "You're all set. Your $49/month hosting and care plan is active and covers hosting, SSL, uptime checks, and small text or photo edits over email.",
        "",
        "You can download receipts, update cards, or cancel anytime in one click here:",
        stripeCfg.portal_login_url,
        "",
        "Emeka",
      ].join("\n");
      GmailApp.sendEmail(payload.customer_email, "Your hosting and care plan is active", bodyHost);
      return ContentService.createTextOutput(JSON.stringify({ ok: true, handled: evt })).setMimeType(
        ContentService.MimeType.JSON
      );
    }

    if (evt === "website_preview_request" && payload.email) {
      var wUrl = payload.current_website || "";
      var hasUrl = extractUrlsFromText(wUrl).length > 0;
      var wBiz = payload.business_name || "your business";
      var wBody = hasUrl
        ? [
            "Hey there,",
            "",
            "Got your preview request for " + wBiz + ". Opening " + wUrl + " on my phone now and putting together a clean mockup for you.",
            "",
            "I'll email the live preview link over shortly. All over email, no phone calls.",
            "",
            "Emeka",
          ].join("\n")
        : [
            "Hey there,",
            "",
            "Got your preview request for " + wBiz + ". Looks like your current website URL wasn't included.",
            "",
            "Reply with your website link (or let me know if you don't have one yet) and I'll put a working mobile mockup together for you.",
            "",
            "Emeka",
          ].join("\n");

      GmailApp.sendEmail(payload.email, "Re: Your website preview for " + wBiz, wBody);
      maybeOpenGitHubLeadIssue(
        "Lead Preview: " + wBiz,
        "Email: " + payload.email + "\nTrade/City: " + (payload.trade_and_city || "") + "\nWebsite: " + wUrl + "\nInstant <5s confirmation sent via Vercel + Apps Script."
      );
      return ContentService.createTextOutput(JSON.stringify({ ok: true, handled: evt })).setMimeType(
        ContentService.MimeType.JSON
      );
    }

    if (evt === "setup_onboarding" && payload.email) {
      var dns = getRegistrarDnsInstructions(payload.domain_registrar, payload.website_domain);
      var onbBody = [
        "Hey there,",
        "",
        "Got your setup details for " + (payload.business_name || "your site") + ". Here are your exact 3 steps inside " + (payload.domain_registrar || "your registrar") + ":",
        dns,
        "",
        "Reply \"done\" once those are saved and I will verify SSL and confirm as soon as it is live.",
        "",
        "Emeka",
      ].join("\n");
      GmailApp.sendEmail(payload.email, "DNS steps for " + (payload.website_domain || "your domain"), onbBody);
      GmailApp.sendEmail(
        AUTOPILOT_CONFIG.STUDIO_EMAIL,
        "NEW SETUP ONBOARDING (" + (payload.business_name || "Client") + ")",
        "Business: " + (payload.business_name || "") + "\nEmail: " + payload.email + "\nDomain: " + (payload.website_domain || "") + "\nRegistrar: " + (payload.domain_registrar || "") + "\nLeads Email: " + (payload.leads_email || payload.email) + "\nNotes: " + (payload.final_notes || "None")
      );
      return ContentService.createTextOutput(JSON.stringify({ ok: true, handled: evt })).setMimeType(
        ContentService.MimeType.JSON
      );
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "unknown_event" })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// CommonJS export so scripts/test-autopilot.mjs can regression-test this exact file
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    AUTOPILOT_CONFIG: AUTOPILOT_CONFIG,
    extractEmailAddress: extractEmailAddress,
    extractFirstName: extractFirstName,
    extractUrlsFromText: extractUrlsFromText,
    parseFormSubmitFields: parseFormSubmitFields,
    shouldIgnoreMessage: shouldIgnoreMessage,
    getRegistrarDnsInstructions: getRegistrarDnsInstructions,
    buildPersonalizedStripeUrl: buildPersonalizedStripeUrl,
    classifyMessage: classifyMessage,
  };
}
