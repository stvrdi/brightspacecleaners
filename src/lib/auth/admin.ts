import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { createClient } from "@/lib/supabase/server";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";

export type AdminSession = { user: User; supabase: SupabaseClient | null };

const LOCAL_DEMO_USER = {
  id: "00000000-0000-0000-0000-000000000001",
  email: "local-preview@brightspace.test",
  aud: "authenticated",
  role: "authenticated",
  app_metadata: {},
  user_metadata: {},
  created_at: new Date().toISOString(),
} as unknown as User;

export async function requireAdminUser(): Promise<AdminSession> {
  if (isAdminLocalDemo()) {
    return { user: LOCAL_DEMO_USER, supabase: null };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.role !== "admin") redirect("/?forbidden=1");

  return { user, supabase };
}
