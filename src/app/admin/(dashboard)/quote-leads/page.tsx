import { updateQuoteLeadStatusForm } from "../actions";
import { AdminDemoListPlaceholder } from "@/components/admin/admin-demo-list-placeholder";
import { Button } from "@/components/ui/button";
import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { createClient } from "@/lib/supabase/server";

const statuses = ["new", "contacted", "converted", "archived"] as const;

export default async function AdminQuoteLeadsPage() {
  if (isAdminLocalDemo()) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Quote leads</h1>
        <p className="mt-2 text-sm text-slate-600">
          Pre-booking quote requests from the marketing site — not available in local
          preview.
        </p>
        <div className="mt-8">
          <AdminDemoListPlaceholder name="quote leads" />
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: leads } = await supabase
    .from("quote_leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Quote leads</h1>
        <p className="mt-2 text-sm text-slate-600">
          Legacy leads from the old site quote form. New quote requests go to Jobber—check your Jobber inbox for current requests.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">When</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Package</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {(leads ?? []).map((row) => (
              <tr key={row.id} className="border-b border-slate-100 align-top">
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {new Date(row.created_at).toLocaleString()}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900">{row.full_name}</td>
                <td className="px-4 py-3 text-slate-700">{row.email}</td>
                <td className="px-4 py-3 text-slate-600">{row.package_slug ?? "—"}</td>
                <td className="px-4 py-3">
                  <form action={updateQuoteLeadStatusForm} className="flex flex-wrap items-center gap-2">
                    <input type="hidden" name="id" value={row.id} />
                    <select
                      name="status"
                      defaultValue={row.status}
                      className="rounded-lg border border-slate-200 p-1.5 text-xs"
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <Button type="submit" variant="ghost" className="h-8 text-xs">
                      Update
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!leads?.length ? (
          <p className="p-6 text-sm text-slate-600">No quote leads yet.</p>
        ) : null}
      </div>
    </div>
  );
}
