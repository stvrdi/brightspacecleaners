"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { logBookingReferral } from "@/lib/analytics/referrals-client";
import { ExternalLink } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";

type Props = {
  bookingUrl: string;
  embedUrl: string;
  embedEnabled: boolean;
  packageSlug?: string | null;
  packageName?: string | null;
};

export function HousecallBookingExperience({
  bookingUrl,
  embedUrl,
  embedEnabled,
  packageSlug,
  packageName,
}: Props) {
  const pathname = usePathname();
  const showEmbed = embedEnabled && embedUrl.length > 0;
  const [embedLogged, setEmbedLogged] = useState(false);

  const handoffLog = useCallback(
    (ctaId: string, url: string) => {
      logBookingReferral({
        event_type: "handoff",
        cta_id: ctaId,
        source_path: pathname,
        package_slug: packageSlug ?? null,
        target_url: url,
      });
    },
    [packageSlug, pathname],
  );

  const onEmbedLoad = () => {
    if (embedLogged) return;
    setEmbedLogged(true);
    handoffLog("hcp_embed_view", embedUrl);
  };

  const openBooking = () => {
    if (!bookingUrl) return;
    handoffLog("hcp_open_booking", bookingUrl);
    window.open(bookingUrl, "_blank", "noopener,noreferrer");
  };

  if (!bookingUrl && !showEmbed) {
    return (
      <Card className="border-dashed p-8 text-center text-sm text-slate-600">
        <p className="font-semibold text-slate-900">Online booking is almost ready</p>
        <p className="mt-2">
          Add your online booking URL in Admin → Site settings (or set{" "}
          <code className="rounded bg-slate-100 px-1">
            NEXT_PUBLIC_HOUSECALL_DEFAULT_BOOKING_URL
          </code>
          ).
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {packageName ? (
        <p className="text-sm font-medium text-slate-600">
          Selected package:{" "}
          <span className="font-semibold text-slate-900">{packageName}</span>
        </p>
      ) : null}

      {showEmbed ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <iframe
            title="Online booking"
            src={embedUrl}
            className="min-h-[720px] w-full bg-white"
            onLoad={onEmbedLoad}
          />
        </div>
      ) : null}

      {bookingUrl ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm text-slate-600">
            {showEmbed
              ? "Prefer to open the booking form in a new tab?"
              : "Continue to our online booking form to schedule service and submit your request."}
          </p>
          <Button type="button" className="mt-6 gap-2" onClick={openBooking}>
            Open online booking
            <ExternalLink className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
