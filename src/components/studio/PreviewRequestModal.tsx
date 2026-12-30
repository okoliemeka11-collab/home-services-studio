"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, X } from "lucide-react";

const STUDIO_EMAIL = "okoli.emeka11@gmail.com";

export function openPreviewRequestModal(detail?: {
  trade?: string;
  subject?: string;
  prefill?: string;
}) {
  window.dispatchEvent(
    new CustomEvent("studio:open-request", { detail: detail ?? {} })
  );
}

type DeliveryStatus = "idle" | "sent" | "fallback";

export function PreviewRequestModal() {
  const [open, setOpen] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [tradeCity, setTradeCity] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Free Website Preview Request");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<DeliveryStatus>("idle");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (
        e as CustomEvent<{ trade?: string; subject?: string; prefill?: string }>
      ).detail;
      const pre = (detail?.prefill ?? "").trim();
      setTradeCity(detail?.trade ?? "");
      setSubject(detail?.subject ?? "Free Website Preview Request");
      if (pre) {
        if (pre.includes("@")) {
          setEmail(pre);
          setWebsiteUrl("");
        } else {
          setWebsiteUrl(pre);
        }
      }
      setError("");
      setSending(false);
      setDeliveryStatus("idle");
      setSubmitted(false);
      setCopiedEmail(false);
      setCopiedBrief(false);
      setOpen(true);
    };
    window.addEventListener("studio:open-request", onOpen);
    return () => window.removeEventListener("studio:open-request", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
    setTimeout(() => closeBtnRef.current?.focus(), 20);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      window.__lenis?.start();
    };
  }, [open]);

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

  const handleCopyEmail = async () => {
    await copyText(STUDIO_EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const fullSubject = `${subject} (${businessName.trim() || "New Business"})`;

  const mailBody = [
    `Hi Ringbase team,`,
    ``,
    `I'd like a free mobile website preview for my business:`,
    `- Business Name: ${businessName.trim()}`,
    `- Trade & City: ${tradeCity.trim() || "Home Services"}`,
    `- Current Website: ${websiteUrl.trim() || "None / Not listed"}`,
    `- Reply Email: ${email.trim()}`,
    ``,
    `Thanks!`,
  ].join("\n");

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_EMAIL
  )}&su=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(mailBody)}`;

  const gmailDirectHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    STUDIO_EMAIL
  )}&su=${encodeURIComponent(subject)}`;

  const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    fullSubject
  )}&body=${encodeURIComponent(mailBody)}`;

  const handleCopyBrief = async () => {
    await copyText(
      `To: ${STUDIO_EMAIL}\nSubject: ${fullSubject}\n\n${mailBody}`
    );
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

    setError("");
    setSending(true);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);

    try {
      // Layer 1: Try instant Cloud Autopilot (/api/intake -> Apps Script -> <5s email reply)
      const intakeRes = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "preview_request",
          business_name: businessName.trim(),
          trade_and_city: tradeCity.trim() || "Home Services",
          current_website: websiteUrl.trim() || "",
          email: email.trim(),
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

      // Layer 2: Seamless fallback to FormSubmit if Apps Script webhook isn't configured yet
      const res = await fetch(`https://formsubmit.co/ajax/${STUDIO_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          business_name: businessName.trim(),
          trade_and_city: tradeCity.trim() || "Home Services",
          current_website: websiteUrl.trim() || "Not provided",
          email: email.trim(),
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

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-request-title"
      className="fixed inset-0 z-[120] bg-[#16120F]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[560px] max-h-[92vh] overflow-y-auto bg-white text-[#1B1714] border border-black/15 shadow-[0_32px_90px_rgba(0,0,0,0.4)] p-6 sm:p-10"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close preview request modal"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center border border-black/15 text-[#1B1714] hover:bg-[#1B1714] hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="pt-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B86B35]">
              {deliveryStatus === "sent"
                ? "Request Sent"
                : "Preview Brief Ready"}
            </p>
            <h2
              id="preview-request-title"
              className="mt-2 font-serif font-light text-[34px] sm:text-[40px] leading-[1.02] tracking-[-0.02em] text-[#1B1714] pr-10"
            >
              {deliveryStatus === "sent"
                ? "Got it, thanks."
                : "Ready to send."}
            </h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#635A51]">
              {deliveryStatus === "sent" ? (
                <>
                  Your preview request for{" "}
                  <strong className="text-[#1B1714]">{businessName}</strong>
                  {tradeCity ? ` (${tradeCity})` : ""} went straight to{" "}
                  <span className="text-[#1B1714]">{STUDIO_EMAIL}</span>. I&apos;ll
                  reply to{" "}
                  <strong className="text-[#1B1714]">{email}</strong> within 24
                  hours and send a working mockup within 48 hours. All over
                  email, no phone calls.
                </>
              ) : (
                <>
                  Your request for{" "}
                  <strong className="text-[#1B1714]">{businessName}</strong>
                  {tradeCity ? ` (${tradeCity})` : ""} is ready. Open it in
                  Gmail or copy the text below and I&apos;ll reply within 24
                  hours. All over email, no phone calls.
                </>
              )}
            </p>

            <div className="mt-6 border-t border-b border-black/10 py-4 space-y-1.5 text-[13px] font-mono text-[#635A51]">
              <p>
                <span className="text-[#1B1714]">Business:</span> {businessName}
              </p>
              {tradeCity && (
                <p>
                  <span className="text-[#1B1714]">Trade/City:</span> {tradeCity}
                </p>
              )}
              {websiteUrl && (
                <p className="truncate">
                  <span className="text-[#1B1714]">Site:</span> {websiteUrl}
                </p>
              )}
              <p>
                <span className="text-[#1B1714]">Email:</span> {email}
              </p>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href={gmailComposeHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex flex-1 items-center justify-center gap-2 px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] transition-colors ${
                  deliveryStatus === "sent"
                    ? "border border-[#1B1714] text-[#1B1714] hover:bg-[#1B1714] hover:text-white"
                    : "bg-[#1B1714] text-white hover:bg-[#2B2520]"
                }`}
              >
                <span>
                  {deliveryStatus === "sent"
                    ? "Also open in Gmail →"
                    : "Open in Gmail →"}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center justify-center gap-2 border border-black/20 px-5 py-3.5 text-[12px] font-mono uppercase tracking-[0.06em] text-[#1B1714] hover:border-black cursor-pointer transition-colors"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#B86B35]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Full Brief
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[12px] font-mono uppercase tracking-[0.08em] text-[#635A51]">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setDeliveryStatus("idle");
                  setBusinessName("");
                  setWebsiteUrl("");
                  setEmail("");
                  setError("");
                }}
                className="underline underline-offset-4 hover:text-[#1B1714] cursor-pointer"
              >
                Send another request
              </button>
              <a
                href={mailtoHref}
                className="underline underline-offset-4 hover:text-[#1B1714]"
              >
                Open default mail app
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B86B35]">
              Handled Over Email · No Calls
            </p>
            <h2
              id="preview-request-title"
              className="mt-2 font-serif font-light text-[34px] sm:text-[42px] leading-[1.0] tracking-[-0.02em] text-[#1B1714] pr-10"
            >
              Request Your Free Preview
            </h2>
            <p className="mt-3 text-[14px] leading-[1.58] text-[#635A51]">
              Send your business name and trade. I&apos;ll look over your
              current site on mobile and put together a live mockup you can test
              on your phone first. No obligation.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="req-biz"
                  className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
                >
                  Business Name *
                </label>
                <input
                  id="req-biz"
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => {
                    setBusinessName(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="e.g., Lone Star Plumbing Co."
                  className="w-full border border-black/20 px-4 py-3 text-[14px] text-[#1B1714] placeholder:text-[#8E847A] focus:border-[#1B1714] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="req-trade"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
                  >
                    Trade &amp; City
                  </label>
                  <input
                    id="req-trade"
                    type="text"
                    value={tradeCity}
                    onChange={(e) => setTradeCity(e.target.value)}
                    placeholder="e.g., Roofing · Dallas, TX"
                    className="w-full border border-black/20 px-4 py-3 text-[14px] text-[#1B1714] placeholder:text-[#8E847A] focus:border-[#1B1714] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="req-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
                  >
                    Your Email *
                  </label>
                  <input
                    id="req-email"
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

              <div>
                <label
                  htmlFor="req-url"
                  className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[#635A51] mb-1.5"
                >
                  Current Website URL (optional)
                </label>
                <input
                  id="req-url"
                  type="text"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://yourbusiness.com"
                  className="w-full border border-black/20 px-4 py-3 text-[14px] text-[#1B1714] placeholder:text-[#8E847A] focus:border-[#1B1714] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-3 text-[12px] font-medium text-[#B84A24]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="mt-6 w-full rounded-lg bg-[#EA580C] text-white py-3.5 text-[13px] font-semibold uppercase tracking-[0.06em] hover:bg-[#C2410C] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {sending ? "Sending Request..." : "Send Free Preview Request"}
            </button>

            <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#635A51]">
              <a
                href={gmailDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#1B1714] underline underline-offset-4 hover:text-[#B86B35]"
              >
                <span>Open in Gmail</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#1B1714] underline underline-offset-4 hover:text-[#B86B35] cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-[#B86B35]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
