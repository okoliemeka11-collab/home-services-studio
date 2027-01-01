import { SmoothScrollEngine } from "@/components/motion/SmoothScrollEngine";
import { FieldwardHeader } from "@/components/fieldward/FieldwardHeader";
import { FieldwardHero } from "@/components/fieldward/FieldwardHero";
import { FieldwardFeatureDuo } from "@/components/fieldward/FieldwardFeatureDuo";
import { FieldwardShowcaseCarousel } from "@/components/fieldward/FieldwardShowcaseCarousel";
import { FieldwardInteractiveSplit } from "@/components/fieldward/FieldwardInteractiveSplit";
import { FieldwardTradesExpander } from "@/components/fieldward/FieldwardTradesExpander";
import { FieldwardPricingBand } from "@/components/fieldward/FieldwardPricingBand";
import { FieldwardClosingCta } from "@/components/fieldward/FieldwardClosingCta";
import { FieldwardFooter } from "@/components/fieldward/FieldwardFooter";
import { PreviewRequestModal } from "@/components/studio/PreviewRequestModal";

import { SITE_URL, STUDIO_EMAIL } from "@/lib/brand";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Fieldward",
  url: SITE_URL,
  email: STUDIO_EMAIL,
  description:
    "Mobile-first, call-focused websites for US plumbers, roofers, and HVAC contractors. Free 48-hour live preview before paying.",
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  sameAs: [
    "https://www.instagram.com/getfieldward/",
    "https://www.facebook.com/profile.php?id=61598343473083",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Fieldward Website & Care Plans",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Essential Website Setup (First 5 Founding Partners)",
        price: "450",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Growth Dispatcher Website Setup",
        price: "995",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Fleet & Multi-Trade Website Setup",
        price: "2495",
        priceCurrency: "USD",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <SmoothScrollEngine>
      <div className="min-h-screen bg-white text-[#0E1116] overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <FieldwardHeader />
        <main>
          <FieldwardHero />
          <FieldwardFeatureDuo />
          <FieldwardShowcaseCarousel />
          <FieldwardInteractiveSplit />
          <FieldwardTradesExpander />
          <FieldwardPricingBand />
          <FieldwardClosingCta />
        </main>
        <FieldwardFooter />
        <PreviewRequestModal />
      </div>
    </SmoothScrollEngine>
  );
}
