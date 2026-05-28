import { createServiceClient } from "@/lib/supabase/service";
import { NextResponse } from "next/server";
import { z } from "zod";

const bodySchema = z.object({
  event_type: z.enum(["cta_click", "handoff"]),
  cta_id: z.string().max(120).optional().nullable(),
  source_path: z.string().max(500).optional().nullable(),
  package_slug: z.string().max(120).optional().nullable(),
  target_url: z.string().max(2000),
  referrer: z.string().max(2000).optional().nullable(),
  user_agent: z.string().max(500).optional().nullable(),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  try {
    const supabase = createServiceClient();
    const { error } = await supabase.from("booking_referrals").insert({
      event_type: parsed.data.event_type,
      cta_id: parsed.data.cta_id ?? null,
      source_path: parsed.data.source_path ?? null,
      package_slug: parsed.data.package_slug ?? null,
      target_url: parsed.data.target_url,
      referrer: parsed.data.referrer ?? null,
      user_agent: parsed.data.user_agent ?? null,
    });
    if (error) throw error;
  } catch {
    return NextResponse.json({ error: "Could not log event" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
