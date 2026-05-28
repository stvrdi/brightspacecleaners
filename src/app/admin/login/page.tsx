"use client";

import { Button, ButtonLink } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

const LOCAL_DEMO =
  process.env.NODE_ENV === "development" &&
  process.env.NEXT_PUBLIC_ADMIN_LOCAL_DEMO === "1";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") ?? "/admin";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { error: signErr } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (signErr) {
      setError(signErr.message);
      return;
    }
    router.replace(redirectTo);
    router.refresh();
  }

  return (
    <div className="flex min-h-full flex-1 items-center justify-center bg-slate-100 px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Admin sign in</h1>
        <p className="mt-2 text-sm text-slate-600">
          Internal dashboard for Bright Space Cleaners.
        </p>
        {LOCAL_DEMO ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-950">
            <p className="font-semibold">Local preview (no Supabase login)</p>
            <p className="mt-1 text-emerald-900/90">
              With <code className="rounded bg-white/70 px-1">NEXT_PUBLIC_ADMIN_LOCAL_DEMO=1</code>{" "}
              in <code className="rounded bg-white/70 px-1">.env.local</code>, you can open the admin
              shell without creating a user.
            </p>
            <ButtonLink href="/admin" variant="secondary" className="mt-4 w-full">
              Open admin dashboard
            </ButtonLink>
          </div>
        ) : null}
        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              className="mt-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              className="mt-1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>
        <p className="mt-6 text-xs text-slate-500">
          Grant admin in Supabase: update your profile row to{" "}
          <code className="rounded bg-slate-100 px-1">role = &apos;admin&apos;</code>.
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-600">Loading…</div>}>
      <LoginForm />
    </Suspense>
  );
}
