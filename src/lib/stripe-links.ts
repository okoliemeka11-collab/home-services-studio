import stripeConfig from "../../ops/stripe-config.json";

export type StripeMode = "sandbox" | "live";

export type StripeLinkKind =
  | "setup"
  | "hosting"
  | "growth_setup"
  | "growth_hosting"
  | "growth_annual"
  | "fleet_setup"
  | "fleet_hosting"
  | "fleet_annual";

export interface StripeEnvConfig {
  account_name: string;
  stripe_context: string;
  livemode: boolean;
  setup_product_id: string;
  setup_price_id: string;
  setup_link_id: string;
  setup_link_url: string;
  hosting_product_id: string;
  hosting_price_id: string;
  hosting_link_id: string;
  hosting_link_url: string;
  growth_setup_product_id: string;
  growth_setup_price_id: string;
  growth_setup_link_id: string;
  growth_setup_link_url: string;
  growth_hosting_product_id: string;
  growth_hosting_price_id: string;
  growth_hosting_link_id: string;
  growth_hosting_link_url: string;
  growth_annual_product_id: string;
  growth_annual_price_id: string;
  growth_annual_link_id: string;
  growth_annual_link_url: string;
  fleet_setup_product_id: string;
  fleet_setup_price_id: string;
  fleet_setup_link_id: string;
  fleet_setup_link_url: string;
  fleet_hosting_product_id: string;
  fleet_hosting_price_id: string;
  fleet_hosting_link_id: string;
  fleet_hosting_link_url: string;
  fleet_annual_product_id: string;
  fleet_annual_price_id: string;
  fleet_annual_link_id: string;
  fleet_annual_link_url: string;
  portal_config_id: string;
  portal_login_url: string;
}

export const STRIPE_MODE: StripeMode =
  stripeConfig.mode === "live" ? "live" : "sandbox";

export const ACTIVE_STRIPE: StripeEnvConfig =
  STRIPE_MODE === "live" && stripeConfig.live.setup_link_url
    ? stripeConfig.live
    : stripeConfig.sandbox;

export const CUSTOMER_PORTAL_URL: string = ACTIVE_STRIPE.portal_login_url;

function sanitizeClientRef(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200);
}

const LINK_FIELD_MAP: Record<StripeLinkKind, keyof StripeEnvConfig> = {
  setup: "setup_link_url",
  hosting: "hosting_link_url",
  growth_setup: "growth_setup_link_url",
  growth_hosting: "growth_hosting_link_url",
  growth_annual: "growth_annual_link_url",
  fleet_setup: "fleet_setup_link_url",
  fleet_hosting: "fleet_hosting_link_url",
  fleet_annual: "fleet_annual_link_url",
};

export function buildStripePaymentUrl(
  kind: StripeLinkKind,
  opts?: { slug?: string; email?: string }
): string {
  const baseUrl = String(ACTIVE_STRIPE[LINK_FIELD_MAP[kind]] || "");

  if (!baseUrl) return "https://emeka-studio.vercel.app/#pricing";

  const params = new URLSearchParams();
  if (opts?.slug) {
    const cleanRef = sanitizeClientRef(opts.slug);
    if (cleanRef) {
      params.set("client_reference_id", cleanRef);
    }
  }
  if (opts?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(opts.email.trim())) {
    params.set("prefilled_email", opts.email.trim());
  }

  const query = params.toString();
  if (!query) return baseUrl;
  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}${query}`;
}
