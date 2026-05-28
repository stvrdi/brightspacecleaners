import { AdminDemoListPlaceholder } from "@/components/admin/admin-demo-list-placeholder";
import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AdminOverviewPage() {
  if (isAdminLocalDemo()) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Overview</h1>
        <p className="mt-2 text-sm text-slate-600">
          Snapshot cards use Supabase counts — not available in local preview.
        </p>
        <div className="mt-8">
          <AdminDemoListPlaceholder name="dashboard metrics" />
        </div>
      </div>
    );
  }

  const supabase = await createClient();

  const [quoteLeads, referrals, contacts, packages] = await Promise.all([
    supabase.from("quote_leads").select("*", { count: "exact", head: true }),
    supabase.from("booking_referrals").select("*", { count: "exact", head: true }),
    supabase.from("contact_submissions").select("*", { count: "exact", head: true }),
    supabase.from("packages").select("*", { count: "exact", head: true }),
  ]);

  const cards = [
    { label: "Quote leads", count: quoteLeads.count ?? 0, href: "/admin/quote-leads" },
    { label: "CTA events", count: referrals.count ?? 0, href: "/admin/referrals" },
    { label: "Contact messages", count: contacts.count ?? 0, href: "/admin/contact-submissions" },
    { label: "Packages", count: packages.count ?? 0, href: "/admin/packages" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">Overview</h1>
      <p className="mt-2 text-sm text-slate-600">
        Website content, quote requests, and booking funnel analytics. Scheduling is
        managed through your online booking form.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[var(--bsc-blue)]/40"
          >
            <p className="text-sm font-medium text-slate-500">{c.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{c.count}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
