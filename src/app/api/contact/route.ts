import { sendEmail } from "@/lib/email/send";
import {
  getBusinessSettings,
  getNotificationEmails,
} from "@/lib/data/site-data";
import { createServiceClient } from "@/lib/supabase/service";
import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email(),
  phone: z.string().max(40).optional(),
  message: z.string().min(1).max(4000),
});

export async function POST(request: Request) {
  const json = await request.json();
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const business = await getBusinessSettings();
  const notifications = await getNotificationEmails();
  const to =
    notifications.bookingRecipients.length > 0
      ? notifications.bookingRecipients
      : [business.supportEmail];

  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const supabase = createServiceClient();
      const { error } = await supabase.from("contact_submissions").insert({
        full_name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone?.trim() || null,
        message: parsed.data.message,
      });
      if (error) throw error;
    } catch {
      return NextResponse.json({ error: "Could not save message" }, { status: 500 });
    }
  }

  try {
    await sendEmail({
      to: to.length ? to : [business.supportEmail],
      subject: `Website contact — ${parsed.data.name}`,
      html: `
        <p><strong>Name:</strong> ${parsed.data.name}</p>
        <p><strong>Email:</strong> ${parsed.data.email}</p>
        ${parsed.data.phone ? `<p><strong>Phone:</strong> ${parsed.data.phone}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${parsed.data.message.replace(/\n/g, "<br/>")}</p>
      `,
    });
  } catch {
    return NextResponse.json({ error: "Could not send message" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
