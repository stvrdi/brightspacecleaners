"use client";

import { ButtonLink } from "@/components/ui/button";
import { logBookingReferral } from "@/lib/analytics/referrals-client";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export type TrackedButtonLinkProps = ComponentProps<typeof ButtonLink> & {
  trackId: string;
  packageSlug?: string | null;
};

export function TrackedButtonLink({
  trackId,
  packageSlug,
  onClick,
  href,
  ...rest
}: TrackedButtonLinkProps) {
  const pathname = usePathname();
  const targetUrl = typeof href === "string" ? href : String(href);
  return (
    <ButtonLink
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
