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

export function ThankYouOnboarding() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") === "hosting" ? "hosting" : "setup";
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
    "Here are my domain setup details so we can launch the new site:",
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
      // Layer 1: Try instant Cloud Autopilot (/api/intake -> Apps Script -> <5s registrar DNS reply)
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

      // Layer 2: Direct fallback to FormSubmit if Apps Script webhook isn't configured yet
      const res = await fetch(`https://formsubmit.co/ajax/${STUDIO_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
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
      {/* Simple Fieldward Header */}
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
          <div className="mb-8 border border-[#B86B35]/35 bg-[#F5ECE3] px-4 py-3 text-[12px] font-mono text-[#6E3D1C]">
            TEST MODE: Sandbox checkout session active. No real card was charged.
          </div>
        )}

        {plan === "hosting" ? (
          <div className="border border-black/10 bg-white p-7 sm:p-12 shadow-[0_18px_50px_rgba(27,23,20,0.06)]">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#B86B35]">
              <ShieldCheck className="h-4 w-4" />
              Hosting &amp; Care Plan Active
            </div>
            <h1 className="mt-3 font-serif font-light text-[38px] sm:text-[52px] leading-[1.03] tracking-[-0.02em] text-[#1B1714]">
              Your hosting and care plan is active.
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.65] text-[#635A51]">
              Thanks for subscribing. Your monthly plan covers fast hosting, SSL
              security, uptime checks, and small text or photo edits whenever you
              need them. Just reply over email at{" "}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="text-[#1B1714] underline underline-offset-4"
              >
                {STUDIO_EMAIL}
              </a>{" "}
              and I will handle updates without a ticket system or phone calls.
            </p>

            {shortRef && (
              <p className="mt-5 font-mono text-[11px] text-[#8E847A]">
                Payment reference: {shortRef}
              </p>
            )}

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-black/10 py-6 text-[13px]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B86B35]">
                  Hosting &amp; SSL
                </p>
                <p className="mt-1.5 text-[#635A51]">
                  Fast edge delivery and automatic HTTPS certificates kept up to
                  date.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B86B35]">
                  Small Edits
                </p>
                <p className="mt-1.5 text-[#635A51]">
                  Email new truck photos, service areas, hours, or review quotes
                  anytime.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#B86B35]">
                  Zero Lock-In
                </p>
                <p className="mt-1.5 text-[#635A51]">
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
                className="inline-flex items-center justify-center gap-2 bg-[#1B1714] px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.1em] text-white hover:bg-[#2B2520] transition-colors"
              >
                <span>Open Billing Portal (Receipts &amp; Cancel Anytime)</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/"
                className="inline-flex items-center justify-center border border-black/20 px-6 py-3.5 text-[12px] font-mono uppercase tracking-[0.08em] text-[#1B1714] hover:border-black transition-colors"
              >
                Return to Fieldward
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="border border-black/10 bg-[#2B2520] p-7 sm:p-11 text-[#FAF9F6]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#E09158]">
                Setup Payment Confirmed
              </p>
              <h1 className="mt-3 font-serif font-light text-[38px] sm:text-[54px] leading-[1.02] tracking-[-0.02em]">
                Payment received. Let&apos;s put your site live.
              </h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-[1.65] text-[#DFD7CE]">
                I&apos;ve got your payment and a receipt is on the way from
                Stripe. Fill in the quick form below so I can prepare your
                standalone site and email exact DNS instructions for your
                registrar.
              </p>
              {shortRef && (
                <p className="mt-4 font-mono text-[11px] text-[#C8BEB3]">
                  Reference: {shortRef}
                </p>
              )}

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/15 pt-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158]">
                    Step 01
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#FAF9F6]">
                    Share your registrar below (30 seconds)
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158]">
                    Step 02
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#FAF9F6]">
                    Point 2 quick DNS records (I&apos;ll email exact steps)
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#E09158]">
                    Step 03
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#FAF9F6]">
                    Your new site goes live on your domain
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-black/10 bg-white p-7 sm:p-11 shadow-[0_18px_50px_rgba(27,23,20,0.05)]">
              {submitted ? (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B86B35]">
                    {deliveryStatus === "sent"
                      ? "Onboarding Received"
                      : "Onboarding Brief Ready"}
                  </p>
                  <h2 className="mt-2 font-serif font-light text-[34px] sm:text-[42px] leading-[1.04] text-[#1B1714]">
                    {deliveryStatus === "sent"
                      ? "Got it. Next stop is launch."
                      : "Ready to email over."}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#635A51]">
                    {deliveryStatus === "sent" ? (
                      <>
                        Your setup details for{" "}
                        <strong className="text-[#1B1714]">{businessName}</strong>{" "}
                        ({domain}) went straight to {STUDIO_EMAIL}. I&apos;ll
                        send your exact 3-step {registrar} DNS instructions to{" "}
                        <strong className="text-[#1B1714]">{email}</strong> over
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

                  <div className="mt-6 border-t border-b border-black/10 py-4 space-y-1.5 text-[13px] font-mono text-[#635A51]">
                    <p>
                      <span className="text-[#1B1714]">Business:</span>{" "}
                      {businessName}
                    </p>
                    <p>
                      <span className="text-[#1B1714]">Domain:</span> {domain}
                    </p>
                    <p>
                      <span className="text-[#1B1714]">Registrar:</span>{" "}
                      {registrar}
                    </p>
                    <p>
                      <span className="text-[#1B1714]">Leads Email:</span>{" "}
                      {leadsEmail.trim() || email.trim()}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row gap-3">
                    <a
                      href={gmailComposeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex flex-1 items-center justify-center gap-2 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.1em] transition-colors ${
                        deliveryStatus === "sent"
                          ? "border border-[#1B1714] text-[#1B1714] hover:bg-[#1B1714] hover:text-white"
                          : "bg-[#1B1714] text-white hover:bg-[#2B2520]"
                      }`}
                    >
                      <span>
                        {deliveryStatus === "sent"
                          ? "Also send copy in Gmail"
                          : "Send via Gmail"}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center justify-center gap-2 border border-black/20 px-5 py-3.5 text-[12px] font-mono uppercase tracking-[0.08em] text-[#1B1714] hover:border-black cursor-pointer transition-colors"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#B86B35]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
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
                    className="mt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#635A51] underline underline-offset-4 hover:text-[#1B1714] cursor-pointer"
                  >
                    Edit and resubmit details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B86B35]">
                    Takes 30 Seconds
                  </p>
                  <h2 className="mt-2 font-serif font-light text-[32px] sm:text-[40px] leading-[1.05] text-[#1B1714]">
                    Finish Domain Setup
                  </h2>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#635A51]">
                    Your domain stays in your own account. I never ask for your
                    registrar password, I just email two simple DNS records to
                    point your domain to the new site.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="onb-biz"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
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
                          className="w-full border border-black/20 px-4 py-3 text-[14px] text-[#1B1714] placeholder:text-[#8E847A] focus:border-[#1B1714] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="onb-email"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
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
                          className="w-full border border-black/20 px-4 py-3 text-[14px] text-[#1B1714] placeholder:text-[#8E847A] focus:border-[#1B1714] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="onb-domain"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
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
                          className="w-full border border-black/20 px-4 py-3 text-[14px] text-[#1B1714] placeholder:text-[#8E847A] focus:border-[#1B1714] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="onb-registrar"
                          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
                        >
                          Domain Registrar
                        </label>
                        <select
                          id="onb-registrar"
                          value={registrar}
                          onChange={(e) => setRegistrar(e.target.value)}
                          className="w-full border border-black/20 bg-white px-4 py-3 text-[14px] text-[#1B1714] focus:border-[#1B1714] focus:outline-none"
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
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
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
                        className="w-full border border-black/20 px-4 py-3 text-[14px] text-[#1B1714] placeholder:text-[#8E847A] focus:border-[#1B1714] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="onb-notes"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
                      >
                        Any final wording or photo changes before launch?
                      </label>
                      <textarea
                        id="onb-notes"
                        rows={3}
                        value={finalNotes}
                        onChange={(e) => setFinalNotes(e.target.value)}
                        placeholder="Optional. Leave blank if the preview looks ready to launch."
                        className="w-full border border-black/20 px-4 py-3 text-[14px] text-[#1B1714] placeholder:text-[#8E847A] focus:border-[#1B1714] focus:outline-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-4 text-[13px] font-medium text-[#B84A24]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-6 w-full bg-[#1B1714] px-6 py-4 text-[12px] font-medium uppercase tracking-[0.1em] text-white hover:bg-[#2B2520] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {sending
                      ? "Sending Setup Details..."
                      : "Send Domain Setup Details"}
                  </button>

                  <p className="mt-4 text-center text-[12px] text-[#8E847A]">
                    Need help finding your registrar? Email{" "}
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="text-[#1B1714] underline underline-offset-4"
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
