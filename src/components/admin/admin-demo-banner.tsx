export function AdminDemoBanner() {
  return (
    <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950">
      <p className="font-semibold">Local admin preview</p>
      <p className="mt-1 text-amber-900/90">
        You are in demo mode (<code className="rounded bg-white/60 px-1">NEXT_PUBLIC_ADMIN_LOCAL_DEMO=1</code>
        ). Lists that need Supabase will appear empty; Packages and Pricing rules use built-in sample
        data. Turn this off and configure Supabase when you want real auth and persistence.
      </p>
    </div>
  );
}
