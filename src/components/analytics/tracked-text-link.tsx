"use client";

import { logBookingReferral } from "@/lib/analytics/referrals-client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import type { ComponentProps } from "react";

export type TrackedTextLinkProps = ComponentProps<typeof Link> & {
  trackId: string;
  packageSlug?: string | null;
};

export function TrackedTextLink({
  trackId,
  packageSlug,
  onClick,
  href,
  ...rest
}: TrackedTextLinkProps) {
  const pathname = usePathname();
  const targetUrl = typeof href === "string" ? href : String(href);
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        logBookingReferral({
          event_type: "cta_click",
          cta_id: trackId,
          source_path: pathname,
          package_slug: packageSlug ?? null,
          target_url: targetUrl,
        });
      }}
    />
  );
}
