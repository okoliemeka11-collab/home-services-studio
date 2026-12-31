import type { ProspectSiteConfig } from "@/types/prospect";

export const demoHvac: ProspectSiteConfig = {
  slug: "demo-hvac",
  isDemo: true,
  themeVariant: "clean-modern",
  businessName: "Summit Air & Heating",
  trade: "hvac",
  city: "Phoenix",
  state: "AZ",
  phone: "(602) 555-0172",
  phoneHref: "+16025550172",
  hours: "Mon–Sun 6:00 AM – 10:00 PM · Same-Day AC Dispatch",
  licenseNumber: "AZ ROC #319842 · NATE Certified",
  tagline: "Whisper-quiet cooling, honest diagnostics, and fast Phoenix AC service.",
  heroEyebrow: "PHOENIX VALLEY · LICENSED HVAC & HEAT PUMP SPECIALISTS",
  heroHeadline: "Reliable Valley cooling, diagnosed honestly and fixed today.",
  heroSubheadline:
    "When it's 112° outside, you shouldn't wait until tomorrow. Get same-day AC repair, high-efficiency heat pump quotes, and upfront pricing with zero commission-driven upsells.",
  heroImage: "/demos/hvac/hvac-hero.jpg",
  yearsInBusiness: 16,
  googleRating: 4.9,
  reviewCount: 418,
  primaryColor: "#112A26",
  accentColor: "#C2592B",
  trustBadges: [
    "AZ ROC Licensed & Bonded",
    "Same-Day Emergency AC Repair",
    "No-Commission Techs",
    "0% APR Financing Available",
  ],
  services: [
    {
      title: "Same-Day AC Repair",
      description:
        "Fast diagnostics for warm vents, frozen coils, blown capacitors, and thermostat failures across all major brands.",
      highlight: "2-hour arrival windows",
    },
    {
      title: "High-Efficiency Heat Pumps",
      description:
        "Variable-speed SEER2 system replacements engineered for lower SRP & APS summer electric bills and whisper-quiet comfort.",
      highlight: "10-year parts warranty",
    },
    {
      title: "Ductless Mini-Splits",
      description:
        "Targeted cooling and heating for garages, casitas, sunrooms, and home offices without tearing open drywall.",
      highlight: "Installed in 1 day",
    },
    {
      title: "Seasonal Maintenance Club",
      description:
        "Spring cooling and fall heating tune-ups, coil rinsing, priority dispatch, and 15% off any needed repair.",
      highlight: "Priority peak-summer booking",
    },
  ],
  reviews: [
    {
      author: "Megan & Chris P.",
      location: "Arcadia, Phoenix",
      rating: 5,
      service: "Emergency AC Repair",
      text: "Our upstairs unit quit during a 110° heatwave. Summit arrived within 90 minutes, showed us the failed capacitor, and fixed it for a fair flat price without pushing a whole new system.",
    },
    {
      author: "Jordan L.",
      location: "Scottsdale, AZ",
      rating: 5,
      service: "Heat Pump Replacement",
      text: "Cleanest mechanical install I've ever seen. They laid down floor protection, balanced every room's airflow, and our July electric bill dropped nearly 28%.",
    },
    {
      author: "Nadia B.",
      location: "Tempe, AZ",
      rating: 5,
      service: "Ductless Mini-Split",
      text: "Put a mini-split in our detached studio. Zero dust, crisp trim work, and super clear communication by email and text from estimate to final inspection.",
    },
  ],
  serviceAreas: [
    "Phoenix",
    "Scottsdale",
    "Tempe",
    "Mesa",
    "Chandler",
    "Gilbert",
    "Glendale",
    "Paradise Valley",
  ],
  guarantees: [
    {
      title: "Repair-First Honesty",
      detail: "Our techs aren't paid sales commissions. We only recommend replacement when it truly saves you money.",
    },
    {
      title: "2-Hour Arrival Windows",
      detail: "Live text updates when your technician is 20 minutes out so you never wait around all day.",
    },
    {
      title: "100% Comfort Guarantee",
      detail: "Every installation is load-calculated and airflow-balanced to hit your target temperature.",
    },
  ],
};
