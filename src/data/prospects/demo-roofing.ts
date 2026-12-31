import type { ProspectSiteConfig } from "@/types/prospect";

export const demoRoofing: ProspectSiteConfig = {
  slug: "demo-roofing",
  isDemo: true,
  themeVariant: "editorial-warm",
  businessName: "Front Range Roofing & Exterior",
  trade: "roofing",
  city: "Denver",
  state: "CO",
  phone: "(303) 555-0148",
  phoneHref: "+13035550148",
  hours: "Mon–Sat 7:00 AM – 7:00 PM · Free 24-Hr Storm Inspections",
  licenseNumber: "CO Roofing Contractor #RC-88241 · GAF Certified",
  tagline: "Built for Colorado hail, wind, and snow, backed by a 10-year workmanship warranty.",
  heroEyebrow: "DENVER METRO · GAF CERTIFIED ROOFING SPECIALISTS",
  heroHeadline: "Architectural roofs engineered for Colorado storms.",
  heroSubheadline:
    "Photo-documented free roof inspections, honest repair-vs-replace advice, and direct hail claim support, installed by dedicated local crews in 1 to 2 days.",
  heroImage: "/demos/roofing/roof-hero.jpg",
  yearsInBusiness: 18,
  googleRating: 4.9,
  reviewCount: 248,
  primaryColor: "#1C1917",
  accentColor: "#B45309",
  trustBadges: [
    "GAF Certified Installer",
    "Class-4 Hail-Impact Shingles",
    "10-Year Workmanship Warranty",
    "Insurance Claim Documentation",
  ],
  services: [
    {
      title: "Full Roof Replacement",
      description:
        "Class-4 impact-resistant architectural shingles and standing-seam metal roofs built to outlast Front Range hail.",
      highlight: "Most homes completed in 1–2 days",
    },
    {
      title: "Free Photo Storm Inspections",
      description:
        "High-resolution roof and attic inspection report delivered to your inbox. Never high-pressure door-knocking.",
      highlight: "24-hour digital photo report",
    },
    {
      title: "Targeted Leak & Flashing Repair",
      description:
        "Chimney flashing, skylight seals, wind-lifted shingles, and ridge vents repaired honestly when a full roof isn't needed.",
      highlight: "Repair-first honesty",
    },
    {
      title: "Custom Aluminum Gutters & Downspouts",
      description:
        "Heavy-gauge 5\" and 6\" continuous aluminum gutters, leaf guards, and fascia protection matched to your trim.",
      highlight: "Custom-formed on site",
    },
  ],
  reviews: [
    {
      author: "Greg & Lauren S.",
      location: "Wash Park, Denver",
      rating: 5,
      service: "Class-4 Shingle Replacement",
      text: "After the May hailstorm, Front Range documented every single impact with clear photos and met our adjuster on site. Crew finished in one day and ran magnetic nail sweeps twice.",
    },
    {
      author: "Carlos V.",
      location: "Littleton, CO",
      rating: 5,
      service: "Leak & Flashing Repair",
      text: "Another roofer told me I needed a $19,000 roof. Front Range showed me photos proving it was just cracked chimney flashing and fixed it for a fraction of that.",
    },
    {
      author: "Rachel T.",
      location: "Arvada, CO",
      rating: 5,
      service: "Standing-Seam Metal & Gutters",
      text: "Our home looks completely transformed. Communication was effortless over email and text from quote to final walkthrough.",
    },
  ],
  serviceAreas: [
    "Denver",
    "Littleton",
    "Arvada",
    "Lakewood",
    "Centennial",
    "Golden",
    "Highlands Ranch",
    "Westminster",
  ],
  guarantees: [
    {
      title: "Zero-Pressure Photo Report",
      detail: "See exact photos of your roof before deciding on a repair or replacement.",
    },
    {
      title: "Magnetic Yard Sweep Guarantee",
      detail: "Landscaping tarped during tear-off and triple-swept for stray nails.",
    },
    {
      title: "10-Year Workmanship Warranty",
      detail: "Backed in writing alongside manufacturer lifetime material coverage.",
    },
  ],
};
