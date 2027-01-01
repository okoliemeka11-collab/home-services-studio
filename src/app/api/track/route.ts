import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BOT_UA_RE =
  /bot|crawl|spider|slurp|facebookexternalhit|lighthouse|headless|pingdom|uptime/i;

const VALID_EVENTS = new Set(["preview_view", "call_click", "quote_submit"]);

const DEDUPE_WINDOW_MS = 30 * 60 * 1000;
const recentEvents = new Map<string, number>();

function pruneRecent(now: number) {
  if (recentEvents.size < 200) return;
  for (const [key, ts] of recentEvents.entries()) {
    if (now - ts > DEDUPE_WINDOW_MS) {
      recentEvents.delete(key);
    }
  }
}

export async function POST(req: Request) {
  const userAgent = req.headers.get("user-agent") ?? "";
  if (BOT_UA_RE.test(userAgent)) {
    return NextResponse.json({ ok: true, ignored: "bot" });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: true, ignored: "invalid_json" });
  }

  const event = String(body.event ?? "").trim();
  const slug = String(body.slug ?? "").trim().slice(0, 80);
  if (!VALID_EVENTS.has(event) || !slug) {
    return NextResponse.json({ ok: true, ignored: "invalid_payload" });
  }

  const isDemo = Boolean(body.isDemo);
  const businessName = String(body.businessName ?? "").trim().slice(0, 120);
  const path = String(body.path ?? "").trim().slice(0, 160);

  const now = Date.now();
  pruneRecent(now);
  const dedupeKey = `${slug}:${event}`;
  const lastSeen = recentEvents.get(dedupeKey) ?? 0;
  const shouldForward = now - lastSeen > DEDUPE_WINDOW_MS;

  const appsScriptUrl = process.env.APPS_SCRIPT_WEBHOOK_URL;
  const appsScriptSecret = process.env.APPS_SCRIPT_SECRET;

  if (
    !shouldForward ||
    !appsScriptUrl ||
    !appsScriptSecret ||
    (event === "preview_view" && isDemo)
  ) {
    return NextResponse.json({ ok: true, forwarded: false });
  }

  recentEvents.set(dedupeKey, now);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      redirect: "follow",
      signal: controller.signal,
      body: JSON.stringify({
        secret: appsScriptSecret,
        event_type: "site_telemetry",
        telemetry_event: event,
        slug,
        business_name: businessName,
        is_demo: isDemo,
        path,
        user_agent: userAgent.slice(0, 180),
      }),
    });
  } catch {
    // Telemetry must never break client experience
  } finally {
    clearTimeout(timer);
  }

  return NextResponse.json({ ok: true, forwarded: true });
}
