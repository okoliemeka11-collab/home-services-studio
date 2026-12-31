"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Check, Copy, ExternalLink, ShieldCheck } from "lucide-react";
import { CUSTOMER_PORTAL_URL, STRIPE_MODE } from "@/lib/stripe-links";

const STUDIO_EMAIL = "okoli.emeka11@gmail.com";

const REGISTRAR_OPTIONS = [
  "GoDaddy",
  "Namecheap",
  "Squarespace / Google Domains",
  "Cloudflare",
  "Wix",
  "Bluehost / HostGator",
  "Not sure",
] as const;

type DeliveryStatus = "idle" | "sent" | "fallback";

type PlanMeta = {
  isHosting: boolean;
  badge: string;
  title: string;
  description: string;
};

function getPlanMeta(rawPlan: string | null): PlanMeta {
  const key = (rawPlan ?? "").toLowerCase();
  if (key === "growth_hosting") {
    return {
      isHosting: true,
      badge: "Growth Dispatcher Care Active",
      title: "Your Growth care plan is active.",
      description:
        "Fast cloud hosting, SSL security, unlimited 24-hour small email edits, seasonal swaps, and monthly plain-English call-click summaries are now running.",
    };
  }
  if (key === "fleet_hosting") {
    return {
      isHosting: true,
      badge: "Fleet & Multi-Trade Care Active",
      title: "Your Fleet care plan is active.",
      description:
        "Fast cloud hosting, SSL security, same-day priority email edits, and ongoing support across all your city and service pages are now active.",
    };
  }
  if (key === "hosting") {
    return {
      isHosting: true,
      badge: "Essential Care Plan Active",
      title: "Your hosting and care plan is active.",
      description:
        "Your monthly plan covers fast cloud hosting, SSL security, uptime checks, and small text or photo edits over email.",
    };
  }
  if (key === "growth") {
    return {
      isHosting: false,
      badge: "Growth Dispatcher Setup Confirmed",
      title: "Payment received. Let's launch Growth.",
      description:
        "Got your Growth Dispatcher setup payment and Stripe is emailing your receipt. Share your registrar below so I can wire your site, 3 City & Service SEO pages, and send two quick DNS steps.",
    };
  }
  if (key === "fleet") {
    return {
      isHosting: false,
      badge: "Fleet & Multi-Trade Setup Confirmed",
      title: "Payment received. Let's launch your fleet site.",
      description:
        "Got your Fleet & Multi-Trade setup payment and Stripe is emailing your receipt. Share your registrar below so I can prepare your site, multi-trade pages, quote calculator, and DNS steps.",
    };
  }
  return {
    isHosting: false,
    badge: "Essential Setup Confirmed",
    title: "Payment received. Let's put your site live.",
    description:
      "Got your setup payment and a receipt is on the way from Stripe. Fill in the quick form below so I can prepare your standalone site and email exact DNS instructions for your registrar.",
  };
}

export function ThankYouOnboarding() {
  const searchParams = useSearchParams();
  const planMeta = getPlanMeta(searchParams.get("plan"));
  const rawSessionId = searchParams.get("session_id") ?? "";
  const shortRef = rawSessionId
    ? `${rawSessionId.slice(0, 14)}...${rawSessionId.slice(-6)}`
    : "";

  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [domain, setDomain] = useState("");
  const [registrar, setRegistrar] = useState<string>("GoDaddy");
  const [leadsEmail, setLeadsEmail] = useState("");
  const [finalNotes, setFinalNotes] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<DeliveryStatus>("idle");
  const [copiedBrief, setCopiedBrief] = useState(false);

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
  };

  const fullSubject = `NEW SETUP ONBOARDING (${businessName.trim() || "Client"})`;
  const briefBody = [
    "Hi Emeka,",
    "",
    "Here are my domain setup details so we can launch the new Fieldward site:",
    `- Plan: ${planMeta.badge}`,
    `- Business Name: ${businessName.trim()}`,
    `- Contact Email: ${email.trim()}`,
    `- Website Domain: ${domain.trim()}`,
    `- Domain Registrar: ${registrar}`,
    `- Email for Quote Form Leads: ${leadsEmail.trim() || email.trim()}`,
    `- Final Changes / Notes: ${finalNotes.trim() || "None, ready as previewed"}`,
    rawSessionId ? `- Stripe Session ID: ${rawSessionId}` : "",
    "",
    "Thanks!",
  ]
    .filter((line, idx, arr) => line !== "" || arr[idx - 1] !== "")
    .join("\n");

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_EMAIL
  )}&su=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(briefBody)}`;

  const handleCopyBrief = async () => {
    await copyText(`To: ${STUDIO_EMAIL}\nSubject: ${fullSubject}\n\n${briefBody}`);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2400);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (businessName.trim().length < 2) {
      setError("Please enter your business name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (domain.trim().length < 3 || !domain.includes(".")) {
      setError("Please enter your website domain (for example: yourcompany.com).");
      return;
    }
    if (
      leadsEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadsEmail.trim())
    ) {
      setError("Please enter a valid email address for quote form leads.");
      return;
    }

    setError("");
    setSending(true);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
      const intakeRes = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "setup_onboarding",
          business_name: businessName.trim(),
          email: email.trim(),
          website_domain: domain.trim(),
          domain_registrar: registrar,
          leads_email: leadsEmail.trim() || email.trim(),
          final_notes: finalNotes.trim() || "None",
          stripe_session_id: rawSessionId || "",
        }),
        signal: controller.signal,
      });

      if (intakeRes.ok) {
        const intakeData = (await intakeRes.json()) as {
          ok?: boolean;
          delivery?: string;
        };
        if (intakeData.ok && intakeData.delivery === "autopilot") {
          setDeliveryStatus("sent");
          setSubmitted(true);
          return;
        }
      }

      const res = await fetch(`https://formsubmit.co/ajax/${STUDIO_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          plan: planMeta.badge,
          business_name: businessName.trim(),
          email: email.trim(),
          website_domain: domain.trim(),
          domain_registrar: registrar,
          leads_email: leadsEmail.trim() || email.trim(),
          final_notes: finalNotes.trim() || "None",
          stripe_session_id: rawSessionId || "Not passed",
          stripe_mode: STRIPE_MODE,
          _subject: fullSubject,
          _captcha: "false",
          _template: "table",
        }),
        signal: controller.signal,
      });

      if (res.ok) {
        setDeliveryStatus("sent");
      } else {
        setDeliveryStatus("fallback");
      }
      setSubmitted(true);
    } catch {
      setDeliveryStatus("fallback");
      setSubmitted(true);
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0E1116]">
      <header className="border-b border-[#E4E2DC] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 sm:px-8 py-5">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#0E1116] hover:opacity-80 transition-opacity"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E1116] text-xs font-bold text-[#C8F31D]">
              F
            </span>
            <span className="text-[17px] font-bold tracking-[-0.03em]">
              Fieldward
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#525866] hover:text-[#0E1116] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Fieldward
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 sm:px-8 py-12 sm:py-16">
        {STRIPE_MODE === "sandbox" && (
          <div className="mb-8 rounded-2xl border border-[#2546F0]/25 bg-[#F2F5FF] px-4 py-3 text-[12px] font-mono text-[#1B35C9]">
            TEST MODE: Sandbox checkout session active. No real card was charged.
          </div>
        )}

        {planMeta.isHosting ? (
          <div className="rounded-[24px] border border-[#E4E2DC] bg-[#F7F6F2] p-7 sm:p-12">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0E1116] px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#C8F31D]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {planMeta.badge}
            </div>
            <h1 className="mt-5 font-sans font-bold text-[34px] sm:text-[46px] leading-[1.06] tracking-[-0.032em] text-[#0E1116]">
              {planMeta.title}
            </h1>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.65] text-[#525866]">
              {planMeta.description} Reply anytime at{" "}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="font-semibold text-[#0E1116] underline underline-offset-4 hover:text-[#2546F0]"
              >
                {STUDIO_EMAIL}
              </a>{" "}
              and I will handle updates without a ticket system or phone calls.
            </p>

            {shortRef && (
              <p className="mt-5 font-mono text-[11px] text-[#525866]">
                Payment reference: {shortRef}
              </p>
            )}

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-b border-[#E4E2DC] py-7 text-[13.5px]">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2546F0]">
                  Hosting &amp; SSL
                </p>
                <p className="mt-1.5 leading-[1.55] text-[#525866]">
                  Fast edge delivery and automatic HTTPS certificates kept up to
                  date.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2546F0]">
                  Small Edits
                </p>
                <p className="mt-1.5 leading-[1.55] text-[#525866]">
                  Email new truck photos, service areas, hours, or review quotes
                  anytime.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2546F0]">
                  Zero Lock-In
                </p>
                <p className="mt-1.5 leading-[1.55] text-[#525866]">
                  Download receipts, update cards, or cancel in one click from
                  the portal.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={CUSTOMER_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#2546F0] px-7 text-[14px] font-semibold text-white hover:bg-[#1B35C9] transition-colors"
              >
                <span>Open Billing Portal (Receipts &amp; Cancel Anytime)</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                href="/"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#0E1116]/20 bg-white px-7 text-[14px] font-semibold text-[#0E1116] hover:border-[#0E1116] transition-colors"
              >
                Return to Fieldward
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="rounded-[24px] bg-[#0E1116] p-7 sm:p-11 text-white">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#C8F31D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8F31D]" />
                {planMeta.badge}
              </p>
              <h1 className="mt-5 font-sans font-bold text-[34px] sm:text-[48px] leading-[1.06] tracking-[-0.032em] text-white">
                {planMeta.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.65] text-white/75">
                {planMeta.description}
              </p>
              {shortRef && (
                <p className="mt-4 font-mono text-[11px] text-white/55">
                  Reference: {shortRef}
                </p>
              )}

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/15 pt-6">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8F31D]">
                    Step 01
                  </p>
                  <p className="mt-1.5 text-[14px] text-white/90">
                    Share your registrar below (30 seconds)
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8F31D]">
                    Step 02
                  </p>
                  <p className="mt-1.5 text-[14px] text-white/90">
                    Point 2 quick DNS records (exact steps emailed)
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C8F31D]">
                    Step 03
                  </p>
                  <p className="mt-1.5 text-[14px] text-white/90">
                    Live on your domain within 48 hrs
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-[#E4E2DC] bg-white p-7 sm:p-11">
              {submitted ? (
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2546F0]">
                    {deliveryStatus === "sent"
                      ? "Onboarding Received"
                      : "Onboarding Brief Ready"}
                  </p>
                  <h2 className="mt-2 font-sans font-bold text-[30px] sm:text-[36px] leading-[1.1] tracking-[-0.025em] text-[#0E1116]">
                    {deliveryStatus === "sent"
                      ? "Got it. Next stop is launch."
                      : "Ready to email over."}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#525866]">
                    {deliveryStatus === "sent" ? (
                      <>
                        Your setup details for{" "}
                        <strong className="text-[#0E1116]">{businessName}</strong>{" "}
                        ({domain}) went straight to {STUDIO_EMAIL}. I&apos;ll
                        send your exact 3-step {registrar} DNS instructions to{" "}
                        <strong className="text-[#0E1116]">{email}</strong> over
                        email.
                      </>
                    ) : (
                      <>
                        Use the button below to send your {registrar} setup
                        details straight from Gmail, or copy the text into any
                        email app.
                      </>
                    )}
                  </p>

                  <div className="mt-6 border-t border-b border-[#E4E2DC] py-4 space-y-1.5 text-[13px] font-mono text-[#525866]">
                    <p>
                      <span className="text-[#0E1116]">Plan:</span>{" "}
                      {planMeta.badge}
                    </p>
                    <p>
                      <span className="text-[#0E1116]">Business:</span>{" "}
                      {businessName}
                    </p>
                    <p>
                      <span className="text-[#0E1116]">Domain:</span> {domain}
                    </p>
                    <p>
                      <span className="text-[#0E1116]">Registrar:</span>{" "}
                      {registrar}
                    </p>
                    <p>
                      <span className="text-[#0E1116]">Leads Email:</span>{" "}
                      {leadsEmail.trim() || email.trim()}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row gap-3">
                    <a
                      href={gmailComposeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-[14px] font-semibold transition-colors ${
                        deliveryStatus === "sent"
                          ? "border border-[#0E1116]/25 text-[#0E1116] hover:border-[#0E1116]"
                          : "bg-[#2546F0] text-white hover:bg-[#1B35C9]"
                      }`}
                    >
                      <span>
                        {deliveryStatus === "sent"
                          ? "Also send copy in Gmail"
                          : "Send via Gmail"}
                      </span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#E4E2DC] bg-[#F7F6F2] px-6 text-[13.5px] font-semibold text-[#0E1116] hover:border-[#0E1116] cursor-pointer transition-colors"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4 text-[#2546F0]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Details
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDeliveryStatus("idle");
                      setError("");
                    }}
                    className="mt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#525866] underline underline-offset-4 hover:text-[#0E1116] cursor-pointer"
                  >
                    Edit and resubmit details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2546F0]">
                    Takes 30 Seconds
                  </p>
                  <h2 className="mt-2 font-sans font-bold text-[30px] sm:text-[36px] leading-[1.1] tracking-[-0.025em] text-[#0E1116]">
                    Finish Domain Setup
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#525866]">
                    Your domain stays in your own account. I never ask for your
                    registrar password, I just email two simple DNS records to
                    point your domain to the new site.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="onb-biz"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525866] mb-1.5"
                        >
                          Business Name *
                        </label>
                        <input
                          id="onb-biz"
                          type="text"
                          required
                          value={businessName}
                          onChange={(e) => {
                            setBusinessName(e.target.value);
                            if (error) setError("");
                          }}
                          placeholder="e.g., Ridgeway Plumbing LLC"
                          className="w-full rounded-xl border border-[#E4E2DC] bg-white px-4 py-3 text-[14px] text-[#0E1116] placeholder:text-[#525866]/60 focus:border-[#2546F0] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="onb-email"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525866] mb-1.5"
                        >
                          Your Email *
                        </label>
                        <input
                          id="onb-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (error) setError("");
                          }}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-[#E4E2DC] bg-white px-4 py-3 text-[14px] text-[#0E1116] placeholder:text-[#525866]/60 focus:border-[#2546F0] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="onb-domain"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525866] mb-1.5"
                        >
                          Website Domain *
                        </label>
                        <input
                          id="onb-domain"
                          type="text"
                          required
                          value={domain}
                          onChange={(e) => {
                            setDomain(e.target.value);
                            if (error) setError("");
                          }}
                          placeholder="yourcompany.com"
                          className="w-full rounded-xl border border-[#E4E2DC] bg-white px-4 py-3 text-[14px] text-[#0E1116] placeholder:text-[#525866]/60 focus:border-[#2546F0] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="onb-registrar"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525866] mb-1.5"
                        >
                          Domain Registrar
                        </label>
                        <select
                          id="onb-registrar"
                          value={registrar}
                          onChange={(e) => setRegistrar(e.target.value)}
                          className="w-full rounded-xl border border-[#E4E2DC] bg-white px-4 py-3 text-[14px] text-[#0E1116] focus:border-[#2546F0] focus:outline-none"
                        >
                          {REGISTRAR_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="onb-leads-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525866] mb-1.5"
                      >
                        Email for Quote Form Leads (optional)
                      </label>
                      <input
                        id="onb-leads-email"
                        type="email"
                        value={leadsEmail}
                        onChange={(e) => {
                          setLeadsEmail(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="Defaults to your email above"
                        className="w-full rounded-xl border border-[#E4E2DC] bg-white px-4 py-3 text-[14px] text-[#0E1116] placeholder:text-[#525866]/60 focus:border-[#2546F0] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="onb-notes"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#525866] mb-1.5"
                      >
                        Any final wording or photo changes before launch?
                      </label>
                      <textarea
                        id="onb-notes"
                        rows={3}
                        value={finalNotes}
                        onChange={(e) => setFinalNotes(e.target.value)}
                        placeholder="Optional. Leave blank if the preview looks ready to launch."
                        className="w-full rounded-xl border border-[#E4E2DC] bg-white px-4 py-3 text-[14px] text-[#0E1116] placeholder:text-[#525866]/60 focus:border-[#2546F0] focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-4 text-[13px] font-medium text-[#DC2626]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-6 w-full min-h-[50px] rounded-full bg-[#2546F0] px-7 text-[14.5px] font-semibold text-white hover:bg-[#1B35C9] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {sending
                      ? "Sending Setup Details..."
                      : "Send Domain Setup Details"}
                  </button>

                  <p className="mt-4 text-center text-[12.5px] text-[#525866]">
                    Need help finding your registrar? Email{" "}
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="font-semibold text-[#0E1116] underline underline-offset-4 hover:text-[#2546F0]"
                    >
                      {STUDIO_EMAIL}
                    </a>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
