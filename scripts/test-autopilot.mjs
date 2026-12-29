import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const gsPath = path.join(root, "ops", "automation", "studio-autopilot.gs");
const code = fs.readFileSync(gsPath, "utf8");

// Execute the EXACT Apps Script file in a clean Node sandbox
const sandbox = {
  module: { exports: {} },
  exports: {},
  console,
  Date,
  Object,
  Array,
  String,
  RegExp,
  JSON,
  encodeURIComponent,
  parseInt,
  Boolean,
};
vm.runInNewContext(code, sandbox, { filename: "studio-autopilot.gs" });
const ap = sandbox.module.exports;

const BANNED_PHRASES = [
  "—",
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

const testCfg = {
  setup_link_url: "https://buy.stripe.com/test_setup",
  hosting_link_url: "https://buy.stripe.com/test_hosting",
  portal_login_url: "https://billing.stripe.com/p/login/test_portal",
};

const collectedReplies = [];
let passed = 0;

function check(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    console.error(`  FAIL  ${name}`);
    console.error(`        ${err.message}`);
    process.exitCode = 1;
  }
}

console.log("\n=== Cloud Autopilot Regression Suite ===\n");

// 1. Exact Emeka test email (missing URL)
check("Exact Emeka test email (missing_url)", () => {
  const res = ap.classifyMessage(
    {
      from: "Emeka at FairChase <fairchase.creditcontrol@gmail.com>",
      subject: "Payment",
      body: "Could I get a preview here's my website\n\nEmeka\nFairChase | Credit control for wholesalers\nfairchase.creditcontrol@gmail.com",
      headers: {},
      threadHasStudioSent: false,
      threadHasPreviewLink: false,
    },
    testCfg
  );
  assert.equal(res.kind, "missing_url");
  assert.equal(res.shouldReply, true);
  assert.equal(res.targetEmail, "fairchase.creditcontrol@gmail.com");
  assert.match(res.replyBody, /Hey Emeka,/);
  assert.match(res.replyBody, /website URL/i);
  collectedReplies.push({ name: "missing_url", text: res.replyBody });
});

// 2. Positive preview WITH URL
check("Positive preview WITH URL", () => {
  const res = ap.classifyMessage(
    {
      from: "Frank Sullivan <info@joebsullivanandsons.com>",
      subject: "Re: mobile site",
      body: "Sure, take a look at https://joebsullivanandsons.com",
      headers: {},
      threadHasStudioSent: true,
      threadHasPreviewLink: false,
    },
    testCfg
  );
  assert.equal(res.kind, "positive_preview");
  assert.equal(res.shouldReply, true);
  assert.equal(res.websiteUrl, "https://joebsullivanandsons.com");
  collectedReplies.push({ name: "positive_preview", text: res.replyBody });
});

// 3. Positive preview with bare domain (no https://)
check("Positive preview with bare domain (no https://)", () => {
  const res = ap.classifyMessage(
    {
      from: "owner@examplecontractor.com",
      subject: "Preview",
      body: "Hey can I get a preview of my site acmeplumbing.com thanks!",
      headers: {},
      threadHasStudioSent: false,
      threadHasPreviewLink: false,
    },
    testCfg
  );
  assert.equal(res.kind, "positive_preview");
  assert.equal(res.websiteUrl, "https://acmeplumbing.com");
});

// 4. FormSubmit website preview request targets REAL prospect email
check("FormSubmit Free Website Preview Request targets prospect email", () => {
  const res = ap.classifyMessage(
    {
      from: "FormSubmit <submissions@formsubmit.co>",
      subject: "Free Website Preview Request (Apex Plumbing)",
      body: [
        "business_name: Apex Plumbing",
        "trade_and_city: Plumbing, Charlotte NC",
        "current_website: https://apexplumbingnc.com",
        "email: mike@apexplumbingnc.com",
      ].join("\n"),
      headers: {},
      threadHasStudioSent: false,
      threadHasPreviewLink: false,
    },
    testCfg
  );
  assert.equal(res.kind, "positive_preview");
  assert.equal(res.shouldReply, true);
  assert.equal(res.targetEmail, "mike@apexplumbingnc.com");
  collectedReplies.push({ name: "formsubmit_preview", text: res.replyBody });
});

// 5. Post-preview ready_to_buy includes personalized Stripe link
check("Post-preview ready_to_buy includes client_reference_id & prefilled_email", () => {
  const res = ap.classifyMessage(
    {
      from: "Mike <mike@apexplumbingnc.com>",
      subject: "Re: preview",
      body: "Looks great, let's put it live!",
      headers: {},
      threadHasStudioSent: true,
      threadHasPreviewLink: true,
    },
    testCfg
  );
  assert.equal(res.kind, "ready_to_buy");
  assert.equal(res.shouldReply, true);
  assert.match(res.paymentUrl, /client_reference_id=/);
  assert.match(res.paymentUrl, /prefilled_email=mike%40apexplumbingnc\.com/);
  collectedReplies.push({ name: "ready_to_buy", text: res.replyBody });
});

// 6. Direct immediate buyer from cold outreach
check("Direct immediate buyer (ready_to_buy_immediate)", () => {
  const res = ap.classifyMessage(
    {
      from: "Dave <dave@lonestarhvac.com>",
      subject: "Re: quick thing on Lone Star HVAC mobile site",
      body: "How much? I want to fix our site and buy now.",
      headers: {},
      threadHasStudioSent: true,
      threadHasPreviewLink: false,
    },
    testCfg
  );
  assert.equal(res.kind, "ready_to_buy_immediate");
  assert.equal(res.shouldReply, true);
  assert.match(res.replyBody, /\$450/);
  assert.match(res.replyBody, /\$49\/month/);
  assert.match(res.paymentUrl, /prefilled_email=dave%40lonestarhvac\.com/);
  collectedReplies.push({ name: "ready_to_buy_immediate", text: res.replyBody });
});

// 7. Objection: domain ownership
check("Objection: Do I own my domain?", () => {
  const res = ap.classifyMessage(
    {
      from: "Sarah <sarah@cityroofing.com>",
      subject: "Re: preview",
      body: "Quick question, do I own my domain?",
      headers: {},
      threadHasStudioSent: true,
      threadHasPreviewLink: true,
    },
    testCfg
  );
  assert.equal(res.kind, "question_objection");
  assert.equal(res.objectionType, "domain_ownership");
  assert.equal(res.shouldReply, true);
  collectedReplies.push({ name: "objection_domain", text: res.replyBody });
});

// 8. Objection: why $450 / catch
check("Objection: Why only $450?", () => {
  const res = ap.classifyMessage(
    {
      from: "Sarah <sarah@cityroofing.com>",
      subject: "Re: preview",
      body: "Why only $450? What's the catch?",
      headers: {},
      threadHasStudioSent: true,
      threadHasPreviewLink: true,
    },
    testCfg
  );
  assert.equal(res.kind, "question_objection");
  assert.equal(res.objectionType, "why_450");
  assert.match(res.replyBody, /solo/i);
  collectedReplies.push({ name: "objection_why_450", text: res.replyBody });
});

// 9. Objection: request a phone call
check("Objection: Can we hop on a quick call?", () => {
  const res = ap.classifyMessage(
    {
      from: "Tom <tom@plumbingpros.com>",
      subject: "Re: preview",
      body: "Can we hop on a quick call tomorrow?",
      headers: {},
      threadHasStudioSent: true,
      threadHasPreviewLink: true,
    },
    testCfg
  );
  assert.equal(res.kind, "question_objection");
  assert.equal(res.objectionType, "call_request");
  assert.match(res.replyBody, /over email/i);
  collectedReplies.push({ name: "objection_call", text: res.replyBody });
});

// 10. FormSubmit Setup Onboarding (GoDaddy, Namecheap, Cloudflare)
for (const reg of ["GoDaddy", "Namecheap", "Cloudflare"]) {
  check(`Setup Onboarding DNS instructions (${reg})`, () => {
    const res = ap.classifyMessage(
      {
        from: "FormSubmit <submissions@formsubmit.co>",
        subject: "NEW SETUP ONBOARDING (Apex Plumbing)",
        body: [
          "business_name: Apex Plumbing",
          "email: mike@apexplumbingnc.com",
          "website_domain: apexplumbingnc.com",
          `domain_registrar: ${reg}`,
          "leads_email: dispatch@apexplumbingnc.com",
        ].join("\n"),
        headers: {},
        threadHasStudioSent: false,
        threadHasPreviewLink: false,
      },
      testCfg
    );
    assert.equal(res.kind, "paid_setup_onboarding");
    assert.equal(res.shouldReply, true);
    assert.equal(res.targetEmail, "mike@apexplumbingnc.com");
    assert.match(res.replyBody, /76\.76\.21\.21/);
    assert.match(res.replyBody, /cname\.vercel-dns\.com/);
    assert.match(res.replyBody, new RegExp(reg, "i"));
    collectedReplies.push({ name: `onboarding_${reg}`, text: res.replyBody });
  });
}

// 11. Bounce never replies
check("Bounce (mailer-daemon) labeled and never replied", () => {
  const res = ap.classifyMessage(
    {
      from: "Mail Delivery Subsystem <mailer-daemon@googlemail.com>",
      subject: "Delivery Status Notification (Failure)",
      body: "Your message wasn't delivered to info@pineknotroofing.com because 550 5.1.1",
      headers: {},
      threadHasStudioSent: false,
      threadHasPreviewLink: false,
    },
    testCfg
  );
  assert.equal(res.kind, "bounce");
  assert.equal(res.shouldReply, false);
});

// 12. Opt-out never replies
check("Opt-out never replies", () => {
  const res = ap.classifyMessage(
    {
      from: "bob@roofers.com",
      subject: "Re: quick note on mobile site",
      body: "Not interested, please remove me from your list.",
      headers: {},
      threadHasStudioSent: true,
      threadHasPreviewLink: false,
    },
    testCfg
  );
  assert.equal(res.kind, "opt_out");
  assert.equal(res.shouldReply, false);
});

// 13-20. Zero false positives (8 separate checks)
const ignoredSamples = [
  [
    "Ignore Premier League promo",
    { from: "Premier League <PL@email.premierleague.com>", subject: "Midweek action", body: "Watch now", headers: {} },
  ],
  [
    "Ignore Canva newsletter",
    { from: "Kate Hayes <kate@kjbm.kate-canva.com>", subject: "No more Canva AI", body: "Update", headers: { "List-Unsubscribe": "<mailto:unsub@example.com>" } },
  ],
  [
    "Ignore Stripe 2FA alert",
    { from: "Stripe <notifications@stripe.com>", subject: "Two-step authentication is now enabled", body: "Security update", headers: {} },
  ],
  [
    "Ignore Google security alert",
    { from: "Google <noreply-accounts@google.com>", subject: "You shared some Google Account data", body: "Stripe login", headers: {} },
  ],
  [
    "Ignore Hunter.io newsletter",
    { from: "James from Hunter.io <james@hunter.io>", subject: "Selling isn't the worst part", body: "Tips", headers: {} },
  ],
  [
    "Ignore List-Unsubscribe header",
    { from: "promo@randomshop.com", subject: "Website preview sale!", body: "Buy now", headers: { "List-Unsubscribe": "<https://example.com/u>" } },
  ],
  [
    "Ignore Auto-Submitted auto-responder",
    { from: "office@contractor.com", subject: "Re: preview", body: "Out of office until Monday", headers: { "Auto-Submitted": "auto-replied" } },
  ],
  [
    "Ignore personal email without studio intent",
    { from: "friend@gmail.com", subject: "Friday dinner", body: "Hey are you free for dinner Friday at 7?", headers: {} },
  ],
];

for (const [label, msg] of ignoredSamples) {
  check(label, () => {
    const res = ap.classifyMessage(
      { ...msg, threadHasStudioSent: false, threadHasPreviewLink: false },
      testCfg
    );
    assert.equal(res.kind, "ignore");
    assert.equal(res.shouldReply, false);
  });
}

// 21. Anti-AI & Zero Em-Dash Audit across ALL generated replies + entire script
check("Anti-AI & 0 em-dash audit on all generated replies", () => {
  for (const r of collectedReplies) {
    const low = r.text.toLowerCase();
    for (const bad of BANNED_PHRASES) {
      assert.equal(
        low.includes(bad),
        false,
        `Template "${r.name}" contains banned phrase: "${bad}"`
      );
    }
  }
});

console.log(`\nTotal passed: ${passed}\n`);
if (process.exitCode && process.exitCode !== 0) {
  process.exit(process.exitCode);
}
