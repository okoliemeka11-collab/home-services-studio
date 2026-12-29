import {
  Phone,
  Star,
  ShieldCheck,
  Clock,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Award,
} from "lucide-react";
import type { ProspectSiteConfig } from "@/types/prospect";
import { QuoteForm } from "@/components/QuoteForm";
import { PreviewBanner } from "@/components/PreviewBanner";

interface TradeSiteRendererProps {
  config: ProspectSiteConfig;
}

export function TradeSiteRenderer({ config }: TradeSiteRendererProps) {
  const isEditorial = config.themeVariant === "editorial-warm";
  const isCleanModern = config.themeVariant === "clean-modern";

  const pageBg = isCleanModern
    ? "bg-white"
    : isEditorial
      ? "bg-[#FAF8F5]"
      : "bg-slate-50";
  const headingFont = isEditorial ? "font-serif" : "font-sans";
  const cardClass = isCleanModern
    ? "rounded-none border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 hover:border-slate-400 transition"
    : "rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:shadow-md transition";
  const reviewCardClass = isCleanModern
    ? "flex flex-col justify-between rounded-none border-t border-slate-200 pt-6 pb-2"
    : "flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6";

  return (
    <div className={`min-h-screen ${pageBg} text-slate-900 pb-20 md:pb-0`}>
      <PreviewBanner
        businessName={config.businessName}
        isDemo={config.isDemo}
        slug={config.slug}
        contactEmail={config.email}
      />

      {/* Top Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 py-3.5">
          <div className="min-w-0">
            <a
              href="#top"
              className={`block text-base sm:text-xl font-bold tracking-tight leading-tight text-slate-900 ${headingFont}`}
            >
              {config.businessName}
            </a>
            <p className="hidden sm:block text-xs text-slate-500">
              {config.city}, {config.state} · {config.hours}
            </p>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-slate-950 transition">
              Services
            </a>
            <a href="#reviews" className="hover:text-slate-950 transition">
              Reviews
            </a>
            <a href="#areas" className="hover:text-slate-950 transition">
              Service Areas
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${config.phoneHref}`}
              style={{ color: config.primaryColor }}
              className={`hidden sm:inline-flex items-center gap-1.5 border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold hover:bg-slate-50 transition ${
                isCleanModern ? "rounded-full" : "rounded-xl"
              }`}
            >
              <Phone className="h-4 w-4" />
              {config.phone}
            </a>
            <a
              href="#quote"
              style={{ backgroundColor: config.accentColor }}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:opacity-95 transition ${
                isCleanModern ? "rounded-full" : "rounded-xl"
              }`}
            >
              Free Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {isCleanModern ? (
        <section id="top" className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 mb-5">
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    {config.googleRating.toFixed(1)}
                  </span>
                  <span>({config.reviewCount}+ verified reviews)</span>
                  <span className="text-slate-300">/</span>
                  <span>{config.licenseNumber ?? `${config.yearsInBusiness}+ yrs local`}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] leading-[1.08] text-slate-950">
                  {config.heroHeadline}
                </h1>

                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {config.heroSubheadline}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${config.phoneHref}`}
                    style={{ backgroundColor: config.primaryColor }}
                    className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:opacity-95 transition"
                  >
                    <Phone className="h-4 w-4" />
                    Call {config.phone}
                  </a>
                  <a
                    href="#quote"
                    style={{ borderColor: config.accentColor, color: config.accentColor }}
                    className="inline-flex items-center justify-center gap-2 rounded-full border bg-white px-6 py-3.5 text-sm sm:text-base font-semibold hover:bg-slate-50 transition"
                  >
                    Get a Written Quote
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={config.heroImage}
                    alt={`${config.businessName} in ${config.city}, ${config.state}`}
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                  {config.trustBadges.map((badge) => (
                    <span key={badge} className="inline-flex items-center gap-1.5">
                      <CheckCircle2
                        style={{ color: config.accentColor }}
                        className="h-3.5 w-3.5 shrink-0"
                      />
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section
          id="top"
          style={{ backgroundColor: config.primaryColor }}
          className="relative overflow-hidden text-white"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/95 border border-white/15">
                  <span className="inline-flex items-center gap-1 text-amber-300">
                    <Star className="h-3.5 w-3.5 fill-amber-300" />
                    {config.googleRating.toFixed(1)}
                  </span>
                  <span>({config.reviewCount}+ Google Reviews)</span>
                  <span className="text-white/40">•</span>
                  <span>{config.yearsInBusiness}+ Years Local</span>
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
                  {config.heroEyebrow}
                </p>

                <h1
                  className={`mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-white ${headingFont}`}
                >
                  {config.heroHeadline}
                </h1>

                <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                  {config.heroSubheadline}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${config.phoneHref}`}
                    style={{ backgroundColor: config.accentColor }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-base font-bold text-white shadow-lg hover:opacity-95 transition"
                  >
                    <Phone className="h-5 w-5" />
                    Call {config.phone}
                  </a>
                  <a
                    href="#quote"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-base font-semibold text-white hover:bg-white/15 transition"
                  >
                    Get a Free Written Quote
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-6 border-t border-white/15">
                  {config.trustBadges.map((badge) => (
                    <div
                      key={badge}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{badge}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-white/15 shadow-2xl bg-slate-900">
                  <img
                    src={config.heroImage}
                    alt={`${config.businessName} in ${config.city}, ${config.state}`}
                    className="aspect-[16/11] w-full object-cover"
                  />
                  <div className="p-4 sm:p-5 bg-slate-950/90 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                        Serving {config.city}, {config.state}
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-white leading-snug">
                        {config.hours}
                      </p>
                    </div>
                    <ShieldCheck className="h-6 w-6 text-emerald-400 shrink-0" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Guarantees Bar */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.guarantees.map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <div
                  style={{
                    backgroundColor: `${config.accentColor}15`,
                    color: config.accentColor,
                  }}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center ${
                    isCleanModern ? "rounded-full" : "rounded-xl"
                  }`}
                >
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">{item.title}</h2>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
        <div className="max-w-2xl">
          <p
            style={{ color: config.accentColor }}
            className="text-xs font-bold uppercase tracking-[0.14em]"
          >
            Our Core Services
          </p>
          <h2
            className={`mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 ${headingFont}`}
          >
            Trusted {config.trade.toUpperCase()} solutions for {config.city} homeowners
          </h2>
          <p className="mt-3 text-base text-slate-600">{config.tagline}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.services.map((service) => (
            <div key={service.title} className={cardClass}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900">
                  {service.title}
                </h3>
                {service.highlight && (
                  <span
                    style={{
                      backgroundColor: `${config.accentColor}15`,
                      color: config.accentColor,
                    }}
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                  >
                    {service.highlight}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.description}
              </p>
              <a
                href="#quote"
                style={{ color: config.primaryColor }}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold hover:underline underline-offset-4"
              >
                Request estimate
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section
        id="reviews"
        className={`border-y border-slate-200 ${isCleanModern ? "bg-[#F8FAFC]" : "bg-white"}`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p
                style={{ color: config.accentColor }}
                className="text-xs font-bold uppercase tracking-[0.14em]"
              >
                Verified Local Reputation
              </p>
              <h2
                className={`mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 ${headingFont}`}
              >
                Rated {config.googleRating.toFixed(1)} stars by {config.reviewCount}+ neighbors
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2 text-sm font-bold text-amber-900 self-start">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-500" />
                ))}
              </div>
              <span>{config.googleRating.toFixed(1)} / 5.0</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {config.reviews.map((review) => (
              <blockquote key={review.author} className={reviewCardClass}>
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 pt-4 border-t border-slate-200">
                  <p className="text-sm font-bold text-slate-900">{review.author}</p>
                  <p className="text-xs text-slate-500">
                    {review.location} · {review.service}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form + Service Areas Section */}
      <section id="quote" className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5" id="areas">
            <p
              style={{ color: config.accentColor }}
              className="text-xs font-bold uppercase tracking-[0.14em]"
            >
              Fast Local Dispatch
            </p>
            <h2
              className={`mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 ${headingFont}`}
            >
              Need help in {config.city}? Let&apos;s get it handled.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Call us directly for urgent service or fill out the quick quote form
              and we&apos;ll get back to you promptly with clear pricing.
            </p>

            <div className="mt-6 space-y-3 text-sm text-slate-700">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-slate-500 shrink-0" />
                <a
                  href={`tel:${config.phoneHref}`}
                  className="font-bold text-slate-900 hover:underline"
                >
                  {config.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-slate-500 shrink-0" />
                <span>{config.hours}</span>
              </div>
              {config.licenseNumber && (
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4 w-4 text-slate-500 shrink-0" />
                  <span>{config.licenseNumber}</span>
                </div>
              )}
            </div>

            <div className="mt-8">
              <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                <MapPin className="h-3.5 w-3.5" />
                Areas We Serve
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {config.serviceAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm
              businessName={config.businessName}
              services={config.services.map((s) => s.title)}
              accentColor={config.accentColor}
              formEndpoint={config.formEndpoint}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{ backgroundColor: config.primaryColor }}
        className="text-slate-300"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-base font-bold text-white">{config.businessName}</p>
            <p className="mt-1 text-xs text-slate-300">
              {config.city}, {config.state}
              {config.licenseNumber ? ` · ${config.licenseNumber}` : ""}
            </p>
          </div>
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} {config.businessName}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Call + Quote Bar */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md p-2.5 shadow-lg">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`tel:${config.phoneHref}`}
            style={{ backgroundColor: config.primaryColor }}
            className="inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white"
          >
            <Phone className="h-4 w-4" />
            Call Now
          </a>
          <a
            href="#quote"
            style={{ backgroundColor: config.accentColor }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl py-3 text-sm font-bold text-white"
          >
            Free Quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
