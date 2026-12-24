import { createHash } from "node:crypto";
import { submissionSchema, payload } from "@/lib/grow";

export const runtime = "nodejs";
const requests = new Map<string, { count: number; until: number }>();
const submissions = new Map<string, { state: "pending" | "saved"; until: number }>();
const reply = (status: number) =>
  Response.json({ saved: status === 200 }, { status, headers: { "Cache-Control": "no-store" } });
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (
    origin &&
    origin !== "https://getleadlocal.com" &&
    !(process.env.NODE_ENV !== "production" && origin === new URL(req.url).origin) &&
    !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
  )
    return reply(403);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json" || !req.body)
    return reply(415);
  const now = Date.now();
  for (const cache of [requests, submissions])
    for (const [k, v] of cache) if (v.until <= now) cache.delete(k);
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() ||
    "shared";
  const limit = requests.get(ip) ?? { count: 0, until: now + 60000 };
  if (requests.size >= 5000 || ++limit.count > (ip === "shared" ? 60 : 12)) return reply(429);
  requests.set(ip, limit);
  let raw = "";
  try {
    const reader = req.body.getReader(),
      decoder = new TextDecoder();
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if ((bytes += value.length) > 12000) {
        await reader.cancel();
        return reply(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
  } catch {
    return reply(400);
  }
  let data;
  try {
    data = submissionSchema.parse(JSON.parse(raw));
  } catch {
    return reply(400);
  }
  const key = createHash("sha256").update(JSON.stringify(data)).digest("hex");
  const existing = submissions.get(key);
  if (existing) return reply(existing.state === "saved" ? 200 : 409);
  const endpoint = process.env.GROW_LEAD_WEBHOOK_URL;
  if (!endpoint) {
    // Validation alone is not delivery. The browser must wait for Web3Forms.
    const { firstName, recommendations, tags, marketingConsent, consentTimestamp, ...lead } =
      payload(data);
    return Response.json(
      {
        saved: false,
        delivery: "web3forms",
        fields: {
          ...lead,
          from_name: "GetLeadLocal Growth Assessment",
          subject: "New lead - GetLeadLocal growth assessment",
          name: firstName,
          recommendations: recommendations.map((v, i) => i + 1 + ". " + v).join("\n"),
          marketingConsent: marketingConsent ? "Yes - " + consentTimestamp : "No",
          tags: tags.join(", "),
          marketingReadinessScore: lead.marketingReadinessScore + "/100",
          scoreCoverage: lead.scoreCoverage + "%",
        },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
  if (
    !URL.canParse(endpoint) ||
    new URL(endpoint).protocol !== "https:" ||
    submissions.size >= 5000
  )
    return reply(503);
  submissions.set(key, { state: "pending", until: now + 30000 });
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": data.submissionId },
      body: JSON.stringify(payload(data)),
      signal: AbortSignal.timeout(8000),
      redirect: "error",
      cache: "no-store",
    });
    if (response.ok) {
      submissions.set(key, { state: "saved", until: now + 3600000 });
      return reply(200);
    }
  } catch {
    /* The webhook URL and contact details must stay out of logs. */
  }
  submissions.delete(key);
  return reply(502);
}
