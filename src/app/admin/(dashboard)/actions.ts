"use server";

import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { requireAdminUser } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SupabaseClient } from "@supabase/supabase-js";

export async function signOutAdmin() {
  if (isAdminLocalDemo()) redirect("/admin/login");
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

async function replacePackageFeatures(
  supabase: SupabaseClient,
  packageId: string,
  rawLines: string,
) {
  const lines = rawLines
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  await supabase.from("package_features").delete().eq("package_id", packageId);
  if (!lines.length) return;
  await supabase.from("package_features").insert(
    lines.map((label, i) => ({
      package_id: packageId,
      label,
      sort_order: i,
    })),
  );
}

export async function updatePackage(formData: FormData) {
  const { supabase } = await requireAdminUser();
  if (!supabase) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  let inclusions: unknown = [];
  try {
    inclusions = JSON.parse(String(formData.get("inclusions") ?? "[]"));
  } catch {
    inclusions = [];
  }
  await supabase
    .from("packages")
    .update({
      name: String(formData.get("name") ?? ""),
      short_description: String(formData.get("short_description") ?? ""),
      description: String(formData.get("description") ?? "") || null,
      base_price_cents: Number(formData.get("base_price_cents") ?? 0),
      estimated_hours: Number(formData.get("estimated_hours") ?? 0) || null,
      ideal_use_case: String(formData.get("ideal_use_case") ?? "") || null,
      is_active: formData.get("is_active") === "on",
      sort_order: Number(formData.get("sort_order") ?? 0),
      inclusions,
      housecall_booking_url:
        String(formData.get("housecall_booking_url") ?? "").trim() || null,
      housecall_service_id:
        String(formData.get("housecall_service_id") ?? "").trim() || null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  const featureLines = String(formData.get("feature_lines") ?? "");
  await replacePackageFeatures(supabase, id, featureLines);

  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

export async function deletePackageForm(formData: FormData) {
  const { supabase } = await requireAdminUser();
  if (!supabase) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await supabase.from("packages").delete().eq("id", id);
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

export async function createPackage(formData: FormData) {
  const { supabase } = await requireAdminUser();
  if (!supabase) return;
  const slug = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
  if (!slug) return;
  await supabase.from("packages").insert({
    slug,
    name: String(formData.get("name") ?? "New package"),
    short_description: String(formData.get("short_description") ?? ""),
    base_price_cents: Number(formData.get("base_price_cents") ?? 14900),
    estimated_hours: Number(formData.get("estimated_hours") ?? 3),
    inclusions: [],
    ideal_use_case: "",
    is_active: true,
    sort_order: 99,
  });
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

export async function saveSiteSetting(key: string, value: unknown) {
  const { supabase } = await requireAdminUser();
  if (!supabase) return;
  await supabase.from("site_settings").upsert({
    key,
    value,
    updated_at: new Date().toISOString(),
  });
  revalidatePath("/admin/settings");
}

export async function saveNotificationSettingsForm(formData: FormData) {
  const value = {
    quoteRecipients: String(formData.get("quoteRecipients") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    bookingRecipients: String(formData.get("bookingRecipients") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    paymentRecipients: String(formData.get("paymentRecipients") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  };
  await saveSiteSetting("notification_emails", value);
}

export async function saveBusinessSettingsForm(formData: FormData) {
  await saveSiteSetting("business", {
    businessName: String(formData.get("businessName")),
    phone: String(formData.get("phone")),
    supportEmail: String(formData.get("supportEmail")),
    serviceAreas: String(formData.get("serviceAreas") ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  });
  revalidatePath("/");
}

export async function saveHousecallSettingsForm(formData: FormData) {
  await saveSiteSetting("housecall_pro", {
    defaultBookingUrl: String(formData.get("defaultBookingUrl") ?? "").trim(),
    embedUrl: String(formData.get("embedUrl") ?? "").trim(),
    embedEnabled: formData.get("embedEnabled") === "on",
    notes: String(formData.get("notes") ?? "").trim() || null,
  });
  revalidatePath("/book-now");
}

export async function saveCtaSiteConfigForm(formData: FormData) {
  await saveSiteSetting("cta_config", {
    getQuotePath: String(formData.get("getQuotePath") ?? "/quote").trim() || "/quote",
    bookNowPath: String(formData.get("bookNowPath") ?? "/book-now").trim() || "/book-now",
    quoteSuccessMessage: String(formData.get("quoteSuccessMessage") ?? "").trim(),
  });
  revalidatePath("/");
}

export async function saveHeroUiForm(formData: FormData) {
  await saveSiteSetting("hero_ui", {
    trustStripEnabled: formData.get("trustStripEnabled") === "on",
  });
  revalidatePath("/");
}

export async function updateQuoteLeadStatusForm(formData: FormData) {
  const { supabase } = await requireAdminUser();
  if (!supabase) return;
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !status) return;
  await supabase
    .from("quote_leads")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);
  revalidatePath("/admin/quote-leads");
}

export async function updateContactSubmissionStatusForm(formData: FormData) {
  const { supabase } = await requireAdminUser();
  if (!supabase) return;
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !status) return;
  await supabase.from("contact_submissions").update({ status }).eq("id", id);
  revalidatePath("/admin/contact-submissions");
}

export async function updateServiceAreaForm(formData: FormData) {
  const { supabase } = await requireAdminUser();
  if (!supabase) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await supabase
    .from("service_areas")
    .update({
      name: String(formData.get("name") ?? ""),
      show_on_homepage: formData.get("show_on_homepage") === "on",
      show_in_footer: formData.get("show_in_footer") === "on",
      is_active: formData.get("is_active") === "on",
      sort_order: Number(formData.get("sort_order") ?? 0),
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);
  revalidatePath("/admin/service-areas");
  revalidatePath("/");
}
