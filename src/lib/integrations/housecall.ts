import type { HousecallProSettings, PackageRow } from "@/types/domain";

export function applyPublicHousecallEnv(
  settings: HousecallProSettings,
): HousecallProSettings {
  const envDefault =
    process.env.NEXT_PUBLIC_HOUSECALL_DEFAULT_BOOKING_URL?.trim() ?? "";
  const defaultBookingUrl =
    settings.defaultBookingUrl?.trim() || envDefault || "";
  return {
    ...settings,
    defaultBookingUrl,
    embedUrl: settings.embedUrl?.trim() ?? "",
    embedEnabled: Boolean(settings.embedEnabled),
  };
}

export function resolvePackageBookingUrl(
  pkg: PackageRow | null | undefined,
  defaults: HousecallProSettings,
): string {
  const custom = pkg?.housecall_booking_url?.trim();
  if (custom) return custom;
  return defaults.defaultBookingUrl.trim();
}
