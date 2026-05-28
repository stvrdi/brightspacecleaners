"use client";

export type ReferralPayload = {
  event_type: "cta_click" | "handoff";
  cta_id?: string | null;
  source_path?: string | null;
  package_slug?: string | null;
  target_url: string;
  referrer?: string | null;
  user_agent?: string | null;
};

export function logBookingReferral(payload: ReferralPayload) {
  if (typeof window === "undefined") return;
  void fetch("/api/referrals", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      referrer: payload.referrer ?? (document.referrer || null),
      user_agent: payload.user_agent ?? navigator.userAgent,
    }),
  }).catch(() => {});
}
