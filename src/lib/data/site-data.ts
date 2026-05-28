import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import {
  DEFAULT_BOOKING_PAYMENT_SETTINGS,
  DEFAULT_BUSINESS_SETTINGS,
  DEFAULT_CTA_SITE_CONFIG,
  DEFAULT_HERO_UI,
  DEFAULT_HOUSECALL_PRO,
  DEFAULT_NOTIFICATION_EMAILS,
  DEFAULT_PRICING_RULES,
  FALLBACK_PACKAGES,
} from "@/lib/pricing/defaults";
import { parsePricingRules } from "@/lib/pricing/quote-engine";
import type {
  BookingPaymentSettings,
  BusinessSettings,
  CtaSiteConfig,
  HeroUiSettings,
  HousecallProSettings,
  NotificationEmails,
  PackageRow,
  PricingRules,
  ServiceAreaRow,
} from "@/types/domain";

function mergeFeatureLabels(
  packages: PackageRow[],
  features: { package_id: string; label: string; sort_order: number | null }[],
): PackageRow[] {
  const grouped = new Map<
    string,
    { package_id: string; label: string; sort_order: number | null }[]
  >();
  for (const f of features) {
    const g = grouped.get(f.package_id) ?? [];
    g.push(f);
    grouped.set(f.package_id, g);
  }
  return packages.map((p) => {
    const g = grouped.get(p.id);
    if (!g?.length) return p;
    const ordered = [...g]
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((x) => x.label);
    return { ...p, featureLabels: ordered };
  });
}

async function loadPackagesWithFeatures(
  activeOnly: boolean,
): Promise<PackageRow[] | null> {
  const supabase = await createClient();
  let q = supabase.from("packages").select("*").order("sort_order", { ascending: true });
  if (activeOnly) q = q.eq("is_active", true);
  const { data: packages, error } = await q;
  if (error || !packages?.length) return null;

  const rows = packages as PackageRow[];
  const ids = rows.map((p) => p.id);
  const { data: featRows, error: featErr } = await supabase
    .from("package_features")
    .select("package_id, label, sort_order")
    .in("package_id", ids)
    .order("sort_order", { ascending: true });

  if (featErr || !featRows?.length) return rows;
  return mergeFeatureLabels(
    rows,
    featRows as { package_id: string; label: string; sort_order: number | null }[],
  );
}

export async function getPackages(): Promise<PackageRow[]> {
  try {
    const merged = await loadPackagesWithFeatures(true);
    if (!merged?.length) return FALLBACK_PACKAGES;
    return merged;
  } catch {
    return FALLBACK_PACKAGES;
  }
}

export async function getPackagesAdmin(): Promise<PackageRow[]> {
  if (isAdminLocalDemo()) return FALLBACK_PACKAGES;
  try {
    const merged = await loadPackagesWithFeatures(false);
    if (!merged?.length) return FALLBACK_PACKAGES;
    return merged;
  } catch {
    return FALLBACK_PACKAGES;
  }
}

async function readSetting<T>(key: string, fallback: T): Promise<T> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return fallback;
  try {
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", key)
      .maybeSingle();
    if (error || !data?.value) return fallback;
    return data.value as T;
  } catch {
    return fallback;
  }
}

export async function getPricingRules(): Promise<PricingRules> {
  const raw = await readSetting("pricing_rules", DEFAULT_PRICING_RULES);
  return parsePricingRules(raw);
}

export async function getNotificationEmails(): Promise<NotificationEmails> {
  return readSetting("notification_emails", DEFAULT_NOTIFICATION_EMAILS);
}

export async function getBusinessSettings(): Promise<BusinessSettings> {
  return readSetting("business", DEFAULT_BUSINESS_SETTINGS);
}

export async function getBookingPaymentSettings(): Promise<BookingPaymentSettings> {
  return readSetting("booking_payment", DEFAULT_BOOKING_PAYMENT_SETTINGS);
}

export async function getHousecallProSettings(): Promise<HousecallProSettings> {
  return readSetting("housecall_pro", DEFAULT_HOUSECALL_PRO);
}

export async function getCtaSiteConfig(): Promise<CtaSiteConfig> {
  return readSetting("cta_config", DEFAULT_CTA_SITE_CONFIG);
}

export async function getHeroUiSettings(): Promise<HeroUiSettings> {
  return readSetting("hero_ui", DEFAULT_HERO_UI);
}

export async function getServiceAreaNames(
  surface: "home" | "footer",
): Promise<string[]> {
  const col = surface === "home" ? "show_on_homepage" : "show_in_footer";
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("service_areas")
      .select("name")
      .eq("is_active", true)
      .eq(col, true)
      .order("sort_order", { ascending: true });
    if (error || !data?.length) throw new Error("no rows");
    return data.map((r) => r.name as string);
  } catch {
    const b = await getBusinessSettings();
    return b.serviceAreas;
  }
}

export async function getServiceAreasAdmin(): Promise<ServiceAreaRow[]> {
  if (isAdminLocalDemo()) return [];
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("service_areas")
      .select("*")
      .order("sort_order", { ascending: true });
    if (error || !data) return [];
    return data as ServiceAreaRow[];
  } catch {
    return [];
  }
}
