import { NextResponse } from "next/server";
import { STRIPE_MODE } from "@/lib/stripe-links";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "emeka-okoli-studio",
    stripe_mode: STRIPE_MODE,
    webhook_configured: Boolean(
      process.env.STRIPE_WEBHOOK_SECRET &&
        process.env.APPS_SCRIPT_WEBHOOK_URL &&
        process.env.APPS_SCRIPT_SECRET
    ),
    intake_autopilot_configured: Boolean(
      process.env.APPS_SCRIPT_WEBHOOK_URL && process.env.APPS_SCRIPT_SECRET
    ),
    timestamp_utc: new Date().toISOString(),
  });
}
