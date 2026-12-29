import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoint: "intake",
    autopilot_configured: Boolean(
      process.env.APPS_SCRIPT_WEBHOOK_URL && process.env.APPS_SCRIPT_SECRET
    ),
  });
}

export async function POST(req: Request) {
  const appsScriptUrl = process.env.APPS_SCRIPT_WEBHOOK_URL;
  const appsScriptSecret = process.env.APPS_SCRIPT_SECRET;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const email = String(body.email ?? "").trim();
  const businessName = String(body.business_name ?? "").trim();
  const kind =
    body.kind === "setup_onboarding" ? "setup_onboarding" : "preview_request";

  if (businessName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your business name." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!appsScriptUrl || !appsScriptSecret) {
    return NextResponse.json({
      ok: false,
      delivery: "unconfigured",
    });
  }

  try {
    const forwardRes = await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      body: JSON.stringify({
        secret: appsScriptSecret,
        event_type:
          kind === "setup_onboarding"
            ? "setup_onboarding"
            : "website_preview_request",
        business_name: businessName,
        email,
        trade_and_city: String(body.trade_and_city ?? "").trim(),
        current_website: String(body.current_website ?? "").trim(),
        website_domain: String(body.website_domain ?? "").trim(),
        domain_registrar: String(body.domain_registrar ?? "").trim(),
        leads_email: String(body.leads_email ?? "").trim(),
        final_notes: String(body.final_notes ?? "").trim(),
        stripe_session_id: String(body.stripe_session_id ?? "").trim(),
      }),
    });

    if (!forwardRes.ok) {
      return NextResponse.json({
        ok: false,
        delivery: "fallback",
      });
    }

    return NextResponse.json({
      ok: true,
      delivery: "autopilot",
    });
  } catch {
    return NextResponse.json({
      ok: false,
      delivery: "fallback",
    });
  }
}
