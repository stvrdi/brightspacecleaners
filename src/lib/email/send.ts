import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const from =
  process.env.EMAIL_FROM ?? "Bright Space Cleaners <onboarding@resend.dev>";

export async function sendEmail(options: {
  to: string[];
  subject: string;
  html: string;
  text?: string;
}) {
  if (!resend) {
    console.info("[email] RESEND_API_KEY not set; skipping send:", options.subject);
    return { skipped: true as const };
  }
  const { data, error } = await resend.emails.send({
    from,
    to: options.to,
    subject: options.subject,
    html: options.html,
    text: options.text,
  });
  if (error) {
    console.error("[email] Resend error", error);
    throw new Error(error.message);
  }
  return { skipped: false as const, id: data?.id };
}
