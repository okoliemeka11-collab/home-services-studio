import crypto from "node:crypto";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function verifyStripeSignature(
  rawBody: string,
  sigHeader: string,
  secret: string,
  toleranceSeconds = 300
): boolean {
  if (!sigHeader || !secret) return false;
  const parts = sigHeader.split(",");
  let timestamp = "";
  const signatures: string[] = [];

  for (const part of parts) {
    const [key, value] = part.trim().split("=");
    if (key === "t" && value) timestamp = value;
    if (key === "v1" && value) signatures.push(value);
  }

  if (!timestamp || signatures.length === 0) return false;
  const tsNum = Number(timestamp);
  if (!Number.isFinite(tsNum)) return false;

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSeconds - tsNum) > toleranceSeconds) return false;

  const signedPayload = `${timestamp}.${rawBody}`;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(signedPayload, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");
  return signatures.some((sig) => {
    try {
      const sigBuf = Buffer.from(sig, "hex");
      return (
        sigBuf.length === expectedBuf.length &&
        crypto.timingSafeEqual(sigBuf, expectedBuf)
      );
    } catch {
      return false;
    }
  });
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    endpoint: "stripe-webhook",
    configured: Boolean(
      process.env.STRIPE_WEBHOOK_SECRET &&
        process.env.APPS_SCRIPT_WEBHOOK_URL &&
        process.env.APPS_SCRIPT_SECRET
    ),
  });
}

export async function POST(req: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const appsScriptUrl = process.env.APPS_SCRIPT_WEBHOOK_URL;
  const appsScriptSecret = process.env.APPS_SCRIPT_SECRET;

  if (!webhookSecret) {
    return NextResponse.json(
      { ok: false, error: "STRIPE_WEBHOOK_SECRET is not configured" },
      { status: 503 }
    );
  }

  const rawBody = await req.text();
  const signature = req.headers.get("stripe-signature") ?? "";

  if (!verifyStripeSignature(rawBody, signature, webhookSecret)) {
    return NextResponse.json(
      { ok: false, error: "Invalid Stripe signature" },
      { status: 400 }
    );
  }

  let event: {
    id?: string;
    type?: string;
    data?: {
      object?: {
        id?: string;
        mode?: string;
        amount_total?: number | null;
        currency?: string | null;
        client_reference_id?: string | null;
        customer_details?: {
          email?: string | null;
          name?: string | null;
          individual_name?: string | null;
          business_name?: string | null;
        } | null;
        custom_fields?: Array<{
          key?: string;
          text?: { value?: string | null } | null;
        }>;
      };
    };
  };

  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ ok: true, ignored: event.type ?? "unknown" });
  }

  const session = event.data?.object ?? {};
  const domainField = session.custom_fields?.find(
    (f) => f.key === "website_domain"
  );
  const websiteDomain = domainField?.text?.value ?? "";
  const isSubscription = session.mode === "subscription";

  if (!appsScriptUrl || !appsScriptSecret) {
    return NextResponse.json(
      {
        ok: true,
        received: true,
        forwarded: false,
        note: "APPS_SCRIPT_WEBHOOK_URL or APPS_SCRIPT_SECRET not configured yet",
      },
      { status: 200 }
    );
  }

  try {
    const forwardRes = await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      body: JSON.stringify({
        secret: appsScriptSecret,
        event_type: isSubscription
          ? "stripe_hosting_paid"
          : "stripe_setup_paid",
        stripe_event_id: event.id ?? "",
        session_id: session.id ?? "",
        slug: session.client_reference_id ?? "",
        customer_email: session.customer_details?.email ?? "",
        customer_name:
          session.customer_details?.individual_name ||
          session.customer_details?.name ||
          "",
        business_name: session.customer_details?.business_name ?? "",
        website_domain: websiteDomain,
        amount_total: session.amount_total ?? 0,
        currency: session.currency ?? "usd",
      }),
    });

    if (!forwardRes.ok) {
      return NextResponse.json(
        { ok: false, error: `Apps Script returned ${forwardRes.status}` },
        { status: 502 }
      );
    }

    let respData: { duplicate?: boolean } = {};
    try {
      respData = (await forwardRes.json()) as { duplicate?: boolean };
    } catch {
      respData = {};
    }

    return NextResponse.json({
      ok: true,
      received: true,
      forwarded: true,
      duplicate: Boolean(respData.duplicate),
      event_type: isSubscription ? "stripe_hosting_paid" : "stripe_setup_paid",
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "Forward failed",
      },
      { status: 502 }
    );
  }
}
