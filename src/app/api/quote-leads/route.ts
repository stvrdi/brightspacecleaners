import { sendEmail } from "@/lib/email/send";
import {
  getBusinessSettings,
  getNotificationEmails,
} from "@/lib/data/site-data";
import { createServiceClient } from "@/lib/supabase/service";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  full_name: z.string().min(1).max(200),
  email: z.string().email(),
  phone: z.string().max(40).optional().nullable(),
  postal_code: z.string().max(20).optional().nullable(),
  package_slug: z.string().max(120).optional().nullable(),
  message: z.string().max(8000).optional().nullable(),
  source_path: z.string().max(500).optional().nullable(),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const business = await getBusinessSettings();
  const notifications = await getNotificationEmails();
  const to =
    notifications.quoteRecipients.length > 0
      ? notifications.quoteRecipients
      : [business.supportEmail];

  const payload = {
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone?.trim() || null,
    postal_code: parsed.data.postal_code?.trim() || null,
    package_slug: parsed.data.package_slug?.trim() || null,
    message: parsed.data.message?.trim() || null,
    source_path: parsed.data.source_path?.trim() || null,
    form_payload: {
      source_path: parsed.data.source_path ?? null,
    },
  };

  const emailHtml = `
          <p><strong>Name:</strong> ${parsed.data.full_name}</p>
          <p><strong>Email:</strong> ${parsed.data.email}</p>
          ${parsed.data.phone ? `<p><strong>Phone:</strong> ${parsed.data.phone}</p>` : ""}
          ${parsed.data.postal_code ? `<p><strong>ZIP:</strong> ${parsed.data.postal_code}</p>` : ""}
          ${parsed.data.package_slug ? `<p><strong>Package:</strong> ${parsed.data.package_slug}</p>` : ""}
          ${parsed.data.message ? `<p><strong>Message:</strong></p><p>${parsed.data.message.replace(/\n/g, "<br/>")}</p>` : ""}
        `;

  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      await sendEmail({
        to,
        subject: `Quote request — ${parsed.data.full_name}`,
        html: emailHtml,
      });
    } catch {
      /* optional */
    }
    return NextResponse.json({
      ok: true,
      id: null,
      warning:
        "Lead emailed; add SUPABASE_SERVICE_ROLE_KEY to persist quote leads in the database.",
    });
  }

  try {
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from("quote_leads")
      .insert(payload)
      .select("id")
      .single();
    if (error) throw error;

    try {
      await sendEmail({
        to,
        subject: `Quote request — ${parsed.data.full_name}`,
        html: emailHtml,
      });
    } catch {
      /* email optional */
    }

    return NextResponse.json({ ok: true, id: data?.id ?? null });
  } catch {
    return NextResponse.json({ error: "Could not save quote lead" }, { status: 500 });
  }
}
