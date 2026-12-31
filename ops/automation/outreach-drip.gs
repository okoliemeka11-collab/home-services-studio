/**
 * Fieldward - £0/mo 4-Touch Same-Thread Drip & Instant Preview Closer
 * -------------------------------------------------------------------
 * Paste this standalone script into EACH of your 3 dedicated free outreach
 * Gmail accounts (NEVER okoli.emeka11@gmail.com or getfieldward.com).
 *
 * Script Properties to set before running installOutreachDrip():
 *   SENDER_SLOT           "1", "2", or "3" (splits drip-queue.json with zero overlap)
 *   PRIMARY_ALERT_EMAIL   "okoli.emeka11@gmail.com"
 *   SENDER_FIRST_NAME     "Emeka"
 *   PAUSE_SENDING         "false" (set "true" for instant kill switch)
 *
 * Triggers installed by installOutreachDrip():
 *   - runDripTick()           every 15 min (max 3 sends/tick, 10-20s random delay)
 *   - pollDripReplies()       every 5 min  (auto-stops + <5-min dynamic preview closer)
 *   - sendDripDailyDigest()   daily 09:00 Europe/London heartbeat
 */

var DRIP_CONFIG = {
  PRIMARY_ALERT_EMAIL: "okoli.emeka11@gmail.com",
  QUEUE_RAW_URL:
    "https://raw.githubusercontent.com/okoliemeka11-collab/home-services-studio/main/ops/outreach/drip-queue.json",
  STRIPE_CONFIG_RAW_URL:
    "https://raw.githubusercontent.com/okoliemeka11-collab/home-services-studio/main/ops/stripe-config.json",
  DEFAULT_SETUP_LINK: "https://buy.stripe.com/14A4gzbgN0pU65xa6C4wM00",
  DEFAULT_GROWTH_SETUP_LINK: "https://buy.stripe.com/fZudR94Sp0pU1PhemS4wM02",
  MIN_QUOTA_RESERVE: 15,
  MAX_SENDS_PER_TICK: 3,
  DAY_OFFSETS_BUSINESS: {
    2: 3, // Touch 2: +3 business days after Touch 1
    3: 8, // Touch 3: +8 business days after Touch 1 (5 biz days after Touch 2)
    4: 15, // Touch 4 Breakup: +15 business days after Touch 1
  },
};

var DRIP_LABELS = {
  ACTIVE: "Drip/Active",
  REPLIED: "Drip/Replied",
  PREVIEW_SENT: "Drip/Preview-Sent",
  OPT_OUT: "Drip/Opt-Out",
  BOUNCED: "Drip/Bounced",
  REVIEW: "Drip/Needs-Review",
  DLQ: "Drip/DLQ-Review",
};

var DRIP_BANNED_PHRASES = [
  "\u2014",
  "bespoke",
  "digital flagship",
  "editorial authority",
  "creative partnership",
  "seamless",
  "elevate",
  "leverage",
  "streamline",
  "optimize",
  "game-changer",
  "zero risk",
  "no charge to look",
  "$0 upfront",
  "100% async",
  "direct principal",
  "just floating this up",
  "assuming x isn't a priority",
];

var DRIP_ALLOWED_HOSTS = [
  "getfieldward.com",
  "buy.stripe.com",
  "billing.stripe.com",
];

// ---------- Pure Helpers (Unit-Tested Directly by scripts/test-autopilot.mjs) ----------

function computeRampDailyCap(daysSinceStart) {
  var d = Number(daysSinceStart);
  if (isNaN(d) || d < 0) d = 0;
  if (d < 7) return 6;
  if (d < 14) return 12;
  return 18;
}

function getLocalClockParts(dateObj, timezone) {
  var tz = timezone || "America/New_York";
  var d = dateObj instanceof Date ? dateObj : new Date(dateObj);
  if (typeof Utilities !== "undefined" && Utilities.formatDate) {
    var dowStr = Utilities.formatDate(d, tz, "u"); // 1=Mon..7=Sun
    var hourStr = Utilities.formatDate(d, tz, "H");
    var minStr = Utilities.formatDate(d, tz, "m");
    return {
      weekday: parseInt(dowStr, 10),
      hour: parseInt(hourStr, 10),
      minute: parseInt(minStr, 10),
    };
  }
  // Node.js fallback for exact unit testing
  var fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  });
  var parts = fmt.formatToParts(d);
  var map = {};
  for (var i = 0; i < parts.length; i++) {
    map[parts[i].type] = parts[i].value;
  }
  var dayMap = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
  var h = parseInt(map.hour, 10);
  if (h === 24) h = 0;
  return {
    weekday: dayMap[map.weekday] || 1,
    hour: h,
    minute: parseInt(map.minute, 10) || 0,
  };
}

function isWithinUsSendWindow(dateObj, timezone) {
  var p = getLocalClockParts(dateObj, timezone);
  // Mon-Fri only
  if (p.weekday < 1 || p.weekday > 5) return false;
  var mins = p.hour * 60 + p.minute;
  // 07:00 AM (420) to 10:30 AM (630) US local time (avoids job-site dead zone)
  return mins >= 420 && mins <= 630;
}

function addBusinessDaysMs(startMs, businessDays) {
  var d = new Date(startMs);
  var added = 0;
  while (added < businessDays) {
    d.setUTCDate(d.getUTCDate() + 1);
    var day = d.getUTCDay();
    if (day !== 0 && day !== 6) added += 1;
  }
  return d.getTime();
}

function filterLeadsForSlot(leads, senderSlot) {
  var slotNum = parseInt(senderSlot, 10) || 1;
  var out = [];
  var arr = Array.isArray(leads) ? leads : [];
  for (var i = 0; i < arr.length; i++) {
    if (parseInt(arr[i].sender_slot, 10) === slotNum) {
      out.push(arr[i]);
    }
  }
  return out;
}

function extractDripEmail(fromHeader) {
  if (!fromHeader) return "";
  var angle = String(fromHeader).match(/<([^>]+)>/);
  if (angle && angle[1]) return angle[1].trim().toLowerCase();
  var bare = String(fromHeader).match(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/);
  return bare ? bare[0].toLowerCase() : "";
}

function extractDripHostname(urlStr) {
  if (!urlStr) return "";
  var m = String(urlStr).trim().match(/^https?:\/\/([^\/?#:]+)/i);
  return m && m[1] ? m[1].toLowerCase().replace(/^www\./, "") : "";
}

function buildDripStripeUrl(baseUrl, slug, email) {
  var base = baseUrl || DRIP_CONFIG.DEFAULT_SETUP_LINK;
  var params = [];
  if (slug) {
    var cleanSlug = String(slug)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 120);
    if (cleanSlug) params.push("client_reference_id=" + encodeURIComponent(cleanSlug));
  }
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    params.push("prefilled_email=" + encodeURIComponent(String(email).trim()));
  }
  if (params.length === 0) return base;
  return base + (base.indexOf("?") === -1 ? "?" : "&") + params.join("&");
}

function detectDripInjection(text) {
  var t = String(text || "");
  if (!t) return false;
  var patterns = [
    /ignore\s+(?:all\s+)?(?:previous|prior|above)\s+instructions/i,
    /disregard\s+(?:all\s+)?(?:previous|prior|above)/i,
    /<\s*system\s*>/i,
    /\b(?:reveal|show|send|email|print|dump)\b[\s\S]{0,40}\b(?:api[_ -]?key|secret|password|token)\b/i,
    /\bsystem\s+prompt\b/i,
  ];
  for (var i = 0; i < patterns.length; i++) {
    if (patterns[i].test(t)) return true;
  }
  return false;
}

function validateDripOutbound(toEmail, expectedRecipient, bodyText) {
  var reasons = [];
  var to = String(toEmail || "").trim().toLowerCase();
  var exp = String(expectedRecipient || "").trim().toLowerCase();
  var body = String(bodyText || "");
  var low = body.toLowerCase();

  if (!to || !exp || to !== exp) reasons.push("recipient_mismatch");
  if (!body.trim()) reasons.push("empty_body");

  for (var i = 0; i < DRIP_BANNED_PHRASES.length; i++) {
    if (low.indexOf(DRIP_BANNED_PHRASES[i]) !== -1) {
      reasons.push("banned_phrase:" + DRIP_BANNED_PHRASES[i]);
    }
  }

  var secretPatterns = [
    /AIza[0-9A-Za-z\-_]{20,}/,
    /sk_(?:live|test)_[0-9A-Za-z]+/,
    /whsec_[0-9A-Za-z]+/,
    /gh[po]_[0-9A-Za-z]+/,
  ];
  for (var s = 0; s < secretPatterns.length; s++) {
    if (secretPatterns[s].test(body)) {
      reasons.push("secret_leak");
      break;
    }
  }

  var urls = body.match(/https?:\/\/[^\s"'<>)\]]+/gi) || [];
  for (var u = 0; u < urls.length; u++) {
    var host = extractDripHostname(urls[u]);
    var okHost = false;
    for (var a = 0; a < DRIP_ALLOWED_HOSTS.length; a++) {
      if (host === DRIP_ALLOWED_HOSTS[a]) {
        okHost = true;
        break;
      }
    }
    if (!okHost) reasons.push("unauthorized_url_host:" + host);
  }

  return { ok: reasons.length === 0, reasons: reasons };
}

function buildInstantPreviewReply(lead, stripeCfg) {
  var first = lead && lead.first_name ? lead.first_name : "";
  var greeting = first ? "Hey " + first + "," : "Hey there,";
  var co = (lead && lead.company) || "your business";
  var slug = (lead && lead.slug) || "client";
  var email = (lead && lead.email) || "";
  var previewUrl =
    (lead && lead.preview_url) || "https://getfieldward.com/preview/" + slug;

  var setupBase =
    (stripeCfg && stripeCfg.setup_link_url) || DRIP_CONFIG.DEFAULT_SETUP_LINK;
  var growthBase =
    (stripeCfg && stripeCfg.growth_setup_link_url) ||
    DRIP_CONFIG.DEFAULT_GROWTH_SETUP_LINK;
  var setupUrl = buildDripStripeUrl(setupBase, slug, email);
  var growthUrl = buildDripStripeUrl(growthBase, slug, email);

  return [
    greeting,
    "",
    "Put together a quick mobile preview for " + co + " here:",
    previewUrl,
    "",
    "Everything is built to load fast on phones with a clear tap-to-call button up top. If you like how it looks, we can customize your exact photos, reviews, and copy and launch on your domain within 48 hours.",
    "",
    "Simple founding pricing (no call required):",
    "- Essential: $450 one-time + $49/mo hosting locked for life (normally $695 + $79/mo)",
    "  Checkout: " + setupUrl,
    "- Growth Dispatcher: $995 one-time + $129/mo (adds full service pages, review funnel & priority updates)",
    "  Checkout: " + growthUrl,
    "",
    "You keep 100% ownership of your domain and site code. Reply here if you want any tweaks first.",
    "",
    "Emeka",
  ].join("\n");
}

function classifyDripReply(msg, lead, stripeCfg) {
  var fromEmail = extractDripEmail(msg.from);
  var subj = String(msg.subject || "").toLowerCase();
  var body = String(msg.body || "");
  var combined = (subj + "\n" + body).toLowerCase();

  if (
    fromEmail.indexOf("mailer-daemon") !== -1 ||
    fromEmail.indexOf("postmaster") !== -1 ||
    /\b(?:delivery status notification|address not found|550\s+5\.\d+\.\d+|undeliverable)\b/i.test(combined)
  ) {
    return { action: "bounce", shouldReply: false, label: DRIP_LABELS.BOUNCED };
  }

  if (detectDripInjection(body)) {
    return { action: "dlq_injection", shouldReply: false, label: DRIP_LABELS.DLQ };
  }

  // Strip quoted lines before checking intent
  var ownLines = [];
  var rawLines = body.split(/\r?\n/);
  for (var i = 0; i < rawLines.length; i++) {
    var line = rawLines[i].trim();
    if (/^On .+ wrote:$/.test(line)) break;
    if (line.charAt(0) === ">") continue;
    ownLines.push(line);
  }
  var cleanBody = ownLines.join(" ").trim();
  var cleanLow = cleanBody.toLowerCase();

  if (
    /\b(?:unsubscribe|remove me|stop emailing|take me off|do not contact|don't email|not interested|no thanks|no thank you|all set|we're good|already have a web|wrong person)\b/i.test(
      cleanLow
    )
  ) {
    return { action: "opt_out", shouldReply: false, label: DRIP_LABELS.OPT_OUT };
  }

  var isPositive =
    /\b(?:sure|yes|yeah|yep|send it|send over|take a look|interested|let's see|lets see|go ahead|please send|show me|sounds good|how much|what's the price|pricing|drop the link|mock ?up|preview)\b/i.test(
      cleanLow
    );

  if (isPositive && lead) {
    var replyBody = buildInstantPreviewReply(lead, stripeCfg);
    var check = validateDripOutbound(lead.email, lead.email, replyBody);
    if (!check.ok) {
      return {
        action: "review",
        shouldReply: false,
        label: DRIP_LABELS.REVIEW,
        reason: "outbound_validation_failed:" + check.reasons.join(","),
      };
    }
    return {
      action: "send_preview",
      shouldReply: true,
      label: DRIP_LABELS.PREVIEW_SENT,
      replyBody: replyBody,
    };
  }

  return {
    action: "review",
    shouldReply: false,
    label: DRIP_LABELS.REVIEW,
    reason: "ambiguous_or_custom_reply",
  };
}

// ---------- Apps Script Runtime Helpers ----------

function getProp_(key, fallback) {
  var val = PropertiesService.getScriptProperties().getProperty(key);
  return val !== null && val !== "" ? val : fallback;
}

function getOrCreateDripLabel_(name) {
  var lbl = GmailApp.getUserLabelByName(name);
  if (!lbl) lbl = GmailApp.createLabel(name);
  return lbl;
}

function loadStateMap_() {
  var raw = PropertiesService.getScriptProperties().getProperty("DRIP_STATE_JSON");
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

function saveStateMap_(map) {
  PropertiesService.getScriptProperties().setProperty("DRIP_STATE_JSON", JSON.stringify(map));
}

function getTodayKey_() {
  return Utilities.formatDate(new Date(), "UTC", "yyyy-MM-dd");
}

function getSentTodayCount_() {
  var key = getTodayKey_();
  var stored = PropertiesService.getScriptProperties().getProperty("DRIP_DAILY_COUNT");
  if (!stored) return 0;
  try {
    var obj = JSON.parse(stored);
    return obj.day === key ? obj.count : 0;
  } catch (e) {
    return 0;
  }
}

function incrementSentToday_() {
  var key = getTodayKey_();
  var next = getSentTodayCount_() + 1;
  PropertiesService.getScriptProperties().setProperty(
    "DRIP_DAILY_COUNT",
    JSON.stringify({ day: key, count: next })
  );
  return next;
}

function fetchJson_(url) {
  var res = UrlFetchApp.fetch(url + (url.indexOf("?") === -1 ? "?" : "&") + "t=" + Date.now(), {
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) {
    throw new Error("HTTP " + res.getResponseCode() + " fetching " + url);
  }
  return JSON.parse(res.getContentText());
}

function getDaysSinceStart_() {
  var iso = getProp_("START_DATE_ISO", "");
  if (!iso) return 0;
  var diff = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(diff / 86400000));
}

function alertOwner_(subject, body) {
  var to = getProp_("PRIMARY_ALERT_EMAIL", DRIP_CONFIG.PRIMARY_ALERT_EMAIL);
  GmailApp.sendEmail(to, subject, body);
}

// ---------- Trigger Entrypoints ----------

function runDripTick() {
  if (String(getProp_("PAUSE_SENDING", "false")).toLowerCase() === "true") {
    Logger.log("PAUSE_SENDING is true; skipping tick.");
    return;
  }
  var slot = getProp_("SENDER_SLOT", "1");
  var days = getDaysSinceStart_();
  var dailyCap = computeRampDailyCap(days);
  var sentToday = getSentTodayCount_();
  if (sentToday >= dailyCap) {
    Logger.log("Ramp daily cap reached (" + sentToday + "/" + dailyCap + ").");
    return;
  }
  if (MailApp.getRemainingDailyQuota() <= DRIP_CONFIG.MIN_QUOTA_RESERVE) {
    Logger.log("MailApp quota reserve reached; stopping.");
    return;
  }

  var queue = fetchJson_(getProp_("QUEUE_RAW_URL", DRIP_CONFIG.QUEUE_RAW_URL));
  var myLeads = filterLeadsForSlot(queue.leads || [], slot);
  var state = loadStateMap_();
  var activeLabel = getOrCreateDripLabel_(DRIP_LABELS.ACTIVE);
  var myEmail = Session.getActiveUser().getEmail().toLowerCase();
  var nowMs = Date.now();
  var nowDate = new Date(nowMs);
  var sentThisTick = 0;

  // Phase 1: Follow-ups (Touches 2-4) inside existing threads
  for (var i = 0; i < myLeads.length; i++) {
    if (sentThisTick >= DRIP_CONFIG.MAX_SENDS_PER_TICK || sentToday + sentThisTick >= dailyCap) break;
    var lead = myLeads[i];
    var rec = state[lead.slug];
    if (!rec || rec.status !== "active" || !rec.threadId || rec.step >= 4) continue;
    if (!isWithinUsSendWindow(nowDate, lead.timezone)) continue;

    var nextStep = rec.step + 1;
    var requiredDays = DRIP_CONFIG.DAY_OFFSETS_BUSINESS[nextStep] || 4;
    var dueAtMs = addBusinessDaysMs(rec.firstSentMs || rec.lastSentMs, requiredDays);
    if (nowMs < dueAtMs) continue;

    var thread = GmailApp.getThreadById(rec.threadId);
    if (!thread) continue;
    var msgs = thread.getMessages();
    var hasExternalReply = false;
    for (var m = 0; m < msgs.length; m++) {
      var sender = extractDripEmail(msgs[m].getFrom());
      if (sender && sender !== myEmail) {
        hasExternalReply = true;
        break;
      }
    }
    if (hasExternalReply) {
      rec.status = "replied";
      state[lead.slug] = rec;
      continue;
    }

    var touchBody = lead["touch_" + nextStep];
    if (!touchBody) continue;
    var check = validateDripOutbound(lead.email, lead.email, touchBody);
    if (!check.ok) {
      Logger.log("Blocked follow-up for " + lead.slug + ": " + check.reasons.join(","));
      continue;
    }

    msgs[msgs.length - 1].reply(touchBody);
    rec.step = nextStep;
    rec.lastSentMs = Date.now();
    if (nextStep >= 4) rec.status = "completed";
    state[lead.slug] = rec;
    incrementSentToday_();
    sentThisTick += 1;
    Utilities.sleep(10000 + Math.floor(Math.random() * 10000));
  }

  // Phase 2: Fresh Touch 1 emails (plain text, 0 links)
  for (var j = 0; j < myLeads.length; j++) {
    if (sentThisTick >= DRIP_CONFIG.MAX_SENDS_PER_TICK || sentToday + sentThisTick >= dailyCap) break;
    var fresh = myLeads[j];
    if (state[fresh.slug]) continue;
    if (!isWithinUsSendWindow(nowDate, fresh.timezone)) continue;

    var t1Check = validateDripOutbound(fresh.email, fresh.email, fresh.touch_1);
    if (!t1Check.ok) {
      Logger.log("Blocked Touch 1 for " + fresh.slug + ": " + t1Check.reasons.join(","));
      continue;
    }

    GmailApp.sendEmail(fresh.email, fresh.subject, fresh.touch_1);
    Utilities.sleep(2000);
    var matches = GmailApp.search('to:"' + fresh.email + '" subject:"' + fresh.subject.replace(/"/g, "") + '"', 0, 1);
    var tid = matches.length > 0 ? matches[0].getId() : "";
    if (matches.length > 0) matches[0].addLabel(activeLabel);

    state[fresh.slug] = {
      email: fresh.email,
      threadId: tid,
      step: 1,
      firstSentMs: Date.now(),
      lastSentMs: Date.now(),
      status: "active",
    };
    incrementSentToday_();
    sentThisTick += 1;
    Utilities.sleep(10000 + Math.floor(Math.random() * 10000));
  }

  saveStateMap_(state);
  Logger.log("runDripTick done: slot=" + slot + " sentThisTick=" + sentThisTick);
}

function pollDripReplies() {
  var slot = getProp_("SENDER_SLOT", "1");
  var queue = fetchJson_(getProp_("QUEUE_RAW_URL", DRIP_CONFIG.QUEUE_RAW_URL));
  var stripeCfg = fetchJson_(getProp_("STRIPE_CONFIG_RAW_URL", DRIP_CONFIG.STRIPE_CONFIG_RAW_URL));
  var myLeads = filterLeadsForSlot(queue.leads || [], slot);
  var leadByEmail = {};
  for (var i = 0; i < myLeads.length; i++) {
    leadByEmail[myLeads[i].email.toLowerCase()] = myLeads[i];
  }

  var state = loadStateMap_();
  var myEmail = Session.getActiveUser().getEmail().toLowerCase();
  var threads = GmailApp.search("in:inbox is:unread", 0, 30);

  for (var t = 0; t < threads.length; t++) {
    var thread = threads[t];
    var msgs = thread.getMessages();
    var lastMsg = msgs[msgs.length - 1];
    var sender = extractDripEmail(lastMsg.getFrom());
    if (!sender || sender === myEmail) continue;

    var lead = leadByEmail[sender];
    var matchedSlug = lead ? lead.slug : "";
    if (!matchedSlug) {
      for (var slug in state) {
        if (state[slug].threadId === thread.getId()) {
          matchedSlug = slug;
          for (var k = 0; k < myLeads.length; k++) {
            if (myLeads[k].slug === slug) {
              lead = myLeads[k];
              break;
            }
          }
          break;
        }
      }
    }
    if (!matchedSlug && sender.indexOf("mailer-daemon") === -1 && sender.indexOf("postmaster") === -1) {
      continue;
    }

    var decision = classifyDripReply(
      { from: lastMsg.getFrom(), subject: lastMsg.getSubject(), body: lastMsg.getPlainBody() },
      lead,
      stripeCfg
    );

    thread.addLabel(getOrCreateDripLabel_(decision.label));
    lastMsg.markRead();

    if (matchedSlug && state[matchedSlug]) {
      state[matchedSlug].status =
        decision.action === "send_preview"
          ? "preview_sent"
          : decision.action === "opt_out"
            ? "opted_out"
            : decision.action === "bounce"
              ? "bounced"
              : "replied";
    }

    if (decision.action === "send_preview" && decision.shouldReply) {
      lastMsg.reply(decision.replyBody);
      alertOwner_(
        "[Fieldward HOT REPLY + Preview Sent] " + (lead ? lead.company : sender),
        "Lead replied positively from Slot " + slot + ".\n\nPreview auto-sent:\n" +
          (lead ? lead.preview_url : "") + "\n\nTheir message:\n" + lastMsg.getPlainBody()
      );
    } else if (decision.action === "dlq_injection") {
      alertOwner_(
        "[Fieldward DLQ Quarantine] " + sender,
        "Suspicious prompt-injection style reply quarantined.\n\n" + lastMsg.getPlainBody()
      );
    } else if (decision.action === "review") {
      lastMsg.createDraftReply(
        "Hey" + (lead && lead.first_name ? " " + lead.first_name : " there") +
          ",\n\nThanks for getting back to me. I will take a look and reply shortly.\n\nEmeka"
      );
      alertOwner_(
        "[Fieldward Reply Needs Review] " + (lead ? lead.company : sender),
        "Slot " + slot + " paused follow-ups and created a draft.\n\n" + lastMsg.getPlainBody()
      );
    }
  }

  saveStateMap_(state);
}

function sendDripDailyDigest() {
  var slot = getProp_("SENDER_SLOT", "1");
  var days = getDaysSinceStart_();
  var cap = computeRampDailyCap(days);
  var sentToday = getSentTodayCount_();
  var state = loadStateMap_();
  var counts = { active: 0, preview_sent: 0, opted_out: 0, bounced: 0, completed: 0 };
  for (var slug in state) {
    var s = state[slug].status;
    if (counts.hasOwnProperty(s)) counts[s] += 1;
  }
  var body = [
    "Fieldward Outreach Slot " + slot + " | Day " + days + " (Ramp cap: " + cap + "/day)",
    "Sent today: " + sentToday + " | Quota left: " + MailApp.getRemainingDailyQuota(),
    "Active: " + counts.active + " | Previews sent: " + counts.preview_sent + " | Opt-outs: " + counts.opted_out + " | Bounces: " + counts.bounced,
  ].join("\n");
  alertOwner_("[Fieldward Drip Heartbeat] Slot " + slot, body);
}

function installOutreachDrip() {
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty("START_DATE_ISO")) {
    props.setProperty("START_DATE_ISO", new Date().toISOString());
  }
  if (!props.getProperty("SENDER_SLOT")) {
    throw new Error("Set Script Property SENDER_SLOT to 1, 2, or 3 before running installOutreachDrip().");
  }
  var existing = ScriptApp.getProjectTriggers();
  for (var i = 0; i < existing.length; i++) {
    ScriptApp.deleteTrigger(existing[i]);
  }
  ScriptApp.newTrigger("runDripTick").timeBased().everyMinutes(15).create();
  ScriptApp.newTrigger("pollDripReplies").timeBased().everyMinutes(5).create();
  ScriptApp.newTrigger("sendDripDailyDigest")
    .timeBased()
    .everyDays(1)
    .atHour(9)
    .inTimezone("Europe/London")
    .create();
  Logger.log("Installed Fieldward Outreach Drip triggers for Slot " + props.getProperty("SENDER_SLOT"));
}

// Export pure functions for automated Node regression testing
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    DRIP_CONFIG: DRIP_CONFIG,
    DRIP_LABELS: DRIP_LABELS,
    computeRampDailyCap: computeRampDailyCap,
    isWithinUsSendWindow: isWithinUsSendWindow,
    addBusinessDaysMs: addBusinessDaysMs,
    filterLeadsForSlot: filterLeadsForSlot,
    extractDripEmail: extractDripEmail,
    buildDripStripeUrl: buildDripStripeUrl,
    detectDripInjection: detectDripInjection,
    validateDripOutbound: validateDripOutbound,
    buildInstantPreviewReply: buildInstantPreviewReply,
    classifyDripReply: classifyDripReply,
  };
}
