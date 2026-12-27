"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, X } from "lucide-react";

const STUDIO_EMAIL = "okoli.emeka11@gmail.com";

export function openPreviewRequestModal(detail?: {
  trade?: string;
  subject?: string;
}) {
  window.dispatchEvent(
    new CustomEvent("studio:open-request", { detail: detail ?? {} })
  );
}

export function PreviewRequestModal() {
  const [open, setOpen] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [tradeCity, setTradeCity] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Free Website Preview Request");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ trade?: string; subject?: string }>)
        .detail;
      setTradeCity(detail?.trade ?? "");
      setSubject(detail?.subject ?? "Free Website Preview Request");
      setError("");
      setSubmitted(false);
      setCopied(false);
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("input");
      input.value = STUDIO_EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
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
    setSubmitted(true);
  };

  if (!open) return null;

  const mailBody = [
    `Hi Emeka,`,
    ``,
    `I'd love a free custom website preview for my business:`,
    `- Business Name: ${businessName.trim()}`,
    `- Trade & City: ${tradeCity.trim() || "Home Services"}`,
    `- Current Website: ${websiteUrl.trim() || "None / Not listed"}`,
    `- Reply Email: ${email.trim()}`,
    ``,
    `Thanks!`,
  ].join("\n");

  const mailtoHref = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
    `${subject} — ${businessName.trim() || "New Business"}`
  )}&body=${encodeURIComponent(mailBody)}`;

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
              Preview Brief Ready
            </p>
            <h2
              id="preview-request-title"
              className="mt-2 font-serif font-light text-[34px] sm:text-[40px] leading-[1.02] tracking-[-0.02em] text-[#1B1714]"
            >
              One quick tap to send.
            </h2>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#635A51]">
              Your request for{" "}
              <strong className="text-[#1B1714]">{businessName}</strong>
              {tradeCity ? ` (${tradeCity})` : ""} is formatted below. We reply
              within 24 hours and deliver your clickable preview within 48 hours
              — 100% over email, zero phone calls.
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
                href={mailtoHref}
                className="inline-flex flex-1 items-center justify-center bg-[#1B1714] text-white px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.08em] hover:bg-[#2B2520] transition-colors"
              >
                Open Pre-Filled Email →
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 border border-black/20 px-5 py-3.5 text-[12px] font-mono uppercase tracking-[0.06em] text-[#1B1714] hover:border-black cursor-pointer transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#B86B35]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setBusinessName("");
                setWebsiteUrl("");
                setEmail("");
                setError("");
              }}
              className="mt-5 text-[12px] font-mono uppercase tracking-[0.08em] text-[#635A51] underline underline-offset-4 hover:text-[#1B1714] cursor-pointer"
            >
              Send another request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B86B35]">
              100% Async · Zero Calls
            </p>
            <h2
              id="preview-request-title"
              className="mt-2 font-serif font-light text-[34px] sm:text-[42px] leading-[1.0] tracking-[-0.02em] text-[#1B1714] pr-10"
            >
              Request Your Free Preview
            </h2>
            <p className="mt-3 text-[14px] leading-[1.58] text-[#635A51]">
              Share your business name and trade. We build a live, clickable
              redesign preview first — $0 upfront, zero obligation.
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
              className="mt-6 w-full bg-[#1B1714] text-white py-3.5 text-[13px] font-medium uppercase tracking-[0.1em] hover:bg-[#2B2520] transition-colors cursor-pointer"
            >
              Build My Preview Brief →
            </button>

            <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#635A51]">
              <span>Or email directly: {STUDIO_EMAIL}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#1B1714] underline underline-offset-4 hover:text-[#B86B35] cursor-pointer"
              >
                {copied ? (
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
