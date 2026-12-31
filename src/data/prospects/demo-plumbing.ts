import type { ProspectSiteConfig } from "@/types/prospect";

export const demoPlumbing: ProspectSiteConfig = {
  slug: "demo-plumbing",
  isDemo: true,
  themeVariant: "bold-trade",
  businessName: "Red River Plumbing & Drain",
  trade: "plumbing",
  city: "Austin",
  state: "TX",
  phone: "(512) 555-0194",
  phoneHref: "+15125550194",
  hours: "24/7 Emergency Service · Same-Day Dispatch",
  licenseNumber: "TX Master Plumber #M-41892",
  tagline: "Fast, honest residential plumbing across Greater Austin.",
  heroEyebrow: "AUSTIN, TX · LICENSED & INSURED MASTER PLUMBERS",
  heroHeadline: "On-time Austin plumbers who fix it right the first visit.",
  heroSubheadline:
    "Burst pipe, cold shower, or backed-up drain? Get upfront flat-rate pricing before we turn a wrench, backed by a 2-year workmanship warranty.",
  heroImage: "/demos/plumbing/plumb-hero.jpg",
  yearsInBusiness: 14,
  googleRating: 4.9,
  reviewCount: 312,
  primaryColor: "#0F2942",
  accentColor: "#D97706",
  trustBadges: [
    "Licensed & Insured in TX",
    "Upfront Flat-Rate Pricing",
    "Same-Day Service",
    "2-Year Parts & Labor Warranty",
  ],
  services: [
    {
      title: "Emergency Leak & Pipe Repair",
      description:
        "Rapid shutoff, copper and PEX repiping, slab leak detection, and burst pipe repair with fully stocked trucks.",
      highlight: "60-min emergency dispatch",
    },
    {
      title: "Water Heater Repair & Tankless",
      description:
        "Same-day replacement and service for Rheem, Navien, and Rinnai tankless and standard gas or electric heaters.",
      highlight: "Same-day install available",
    },
    {
      title: "Drain Cleaning & Hydro-Jetting",
      description:
        "Camera-inspected main line clearing, kitchen/bath clogs, and root removal without tearing up your yard.",
      highlight: "Free camera check with clear",
    },
    {
      title: "Fixture & Kitchen Upgrades",
      description:
        "Faucets, garbage disposals, toilets, pressure-reducing valves, and whole-home water filtration systems.",
      highlight: "Clean drop-cloth guarantee",
    },
  ],
  reviews: [
    {
      author: "Hannah M.",
      location: "South Congress, Austin",
      rating: 5,
      service: "Tankless Water Heater",
      text: "Our water heater died Sunday night. Marcus arrived at 8 AM sharp, gave us two clear flat-rate options, and had hot water running before lunch. Zero mess left behind.",
    },
    {
      author: "David R.",
      location: "Cedar Park, TX",
      rating: 5,
      service: "Main Drain Clearing",
      text: "Two other companies quoted us a full yard dig. Red River ran a camera, cleared the root intrusion in 45 minutes, and saved us thousands.",
    },
    {
      author: "Tanya K.",
      location: "Round Rock, TX",
      rating: 5,
      service: "Slab Leak Repair",
      text: "Super communicative from the first text to the final invoice. The price matched the quote to the penny.",
    },
  ],
  serviceAreas: [
    "Austin",
    "Round Rock",
    "Cedar Park",
    "Pflugerville",
    "Lakeway",
    "Buda",
    "Kyle",
    "Georgetown",
  ],
  guarantees: [
    {
      title: "No Surprise Hourly Billing",
      detail: "You approve the exact written price before any work starts.",
    },
    {
      title: "Shoe Covers & Spotless Cleanup",
      detail: "We leave your kitchen, bath, and utility room cleaner than we found it.",
    },
    {
      title: "Local Master Technicians",
      detail: "Background-checked Austin employees, never mystery subcontractors.",
    },
  ],
};
