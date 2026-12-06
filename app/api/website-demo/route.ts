import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  industry: z.string().min(1).max(80),
  websiteStatus: z.string().min(1).max(100),
  website: z.union([z.literal(""), z.string().url().max(500)]),
  name: z.string().min(2).max(120),
  business: z.string().min(2).max(160),
  email: z.string().email().max(254),
  phone: z.string().min(7).max(30),
  location: z.string().min(2).max(160),
  message: z.string().max(2000),
  consent: z.literal(true),
  companyUrl: z.string().max(0),
  attribution: z.record(z.string(), z.string().max(500)),
});

export async function POST(request: Request) {
  const webhook = process.env.WEBSITE_DEMO_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ error: "The request service is not configured yet. Please book a call instead." }, { status: 503 });
  if (Number(request.headers.get("content-length") || 0) > 16000) return NextResponse.json({ error: "Request too large." }, { status: 413 });
  try {
    const data = schema.safeParse(await request.json());
    if (!data.success) return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data.data, form_type: "website_demo" }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Webhook failed");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "We could not send your request. Please try again or book a call." }, { status: 502 });
  }
}
