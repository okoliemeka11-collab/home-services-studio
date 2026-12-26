export type TradeCategory =
  | "plumbing"
  | "roofing"
  | "hvac"
  | "landscaping"
  | "cleaning"
  | "electrical"
  | "general";

export type ThemeVariant = "bold-trade" | "editorial-warm" | "clean-modern";

export interface ServiceItem {
  title: string;
  description: string;
  highlight?: string;
}

export interface ReviewItem {
  author: string;
  location: string;
  text: string;
  rating: number;
  service: string;
}

export interface ProspectSiteConfig {
  slug: string;
  isDemo?: boolean;
  themeVariant: ThemeVariant;
  businessName: string;
  trade: TradeCategory;
  city: string;
  state: string;
  phone: string;
  phoneHref: string; // e.g., "+15125550194"
  email?: string;
  hours: string;
  licenseNumber?: string;
  tagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  yearsInBusiness: number;
  googleRating: number;
  reviewCount: number;
  primaryColor: string; // Main dark/brand hex
  accentColor: string; // CTA/highlight hex
  trustBadges: string[];
  services: ServiceItem[];
  reviews: ReviewItem[];
  serviceAreas: string[];
  guarantees: { title: string; detail: string }[];
  formEndpoint?: string; // Empty = interactive Preview Mode; set on client launch
}
