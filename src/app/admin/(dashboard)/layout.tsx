import { signOutAdmin } from "./actions";
import { AdminDemoBanner } from "@/components/admin/admin-demo-banner";
import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { requireAdminUser } from "@/lib/auth/admin";
import Link from "next/link";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/packages", label: "Packages" },
  { href: "/admin/service-areas", label: "Service areas" },
  { href: "/admin/quote-leads", label: "Quote leads" },
  { href: "/admin/referrals", label: "CTA analytics" },
  { href: "/admin/contact-submissions", label: "Contact" },
  { href: "/admin/settings", label: "Site settings" },
];

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdminUser();

  return (
    <div className="flex min-h-full bg-slate-100">
      <aside className="hidden w-56 shrink-0 border-r border-slate-200 bg-white px-3 py-6 md:block">
        <p className="px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Admin
        </p>
        <nav className="mt-4 flex flex-col gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-2 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[var(--bsc-blue)]"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <form className="mt-8 px-2" action={signOutAdmin}>
          <button
            type="submit"
            className="text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            Sign out
          </button>
        </form>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="border-b border-slate-200 bg-white px-4 py-3 md:hidden">
          <p className="text-sm font-semibold text-slate-900">Admin menu</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </header>
        <div className="p-4 sm:p-6 lg:p-8">
          {isAdminLocalDemo() ? <AdminDemoBanner /> : null}
          {children}
        </div>
      </div>
    </div>
  );
}
