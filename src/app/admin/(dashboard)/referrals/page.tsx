import { AdminDemoListPlaceholder } from "@/components/admin/admin-demo-list-placeholder";
import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { createClient } from "@/lib/supabase/server";

export default async function AdminReferralsPage() {
  if (isAdminLocalDemo()) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">CTA analytics</h1>
        <p className="mt-2 text-sm text-slate-600">
          CTA clicks and online booking handoffs — not available in local preview.
        </p>
        <div className="mt-8">
          <AdminDemoListPlaceholder name="booking referrals" />
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("booking_referrals")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">CTA analytics</h1>
        <p className="mt-2 text-sm text-slate-600">
          Logged when visitors use tracked Book links or open the online booking form from /book-now.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">When</th>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">CTA</th>
              <th className="px-4 py-3">Package</th>
              <th className="px-4 py-3">Target</th>
            </tr>
          </thead>
          <tbody>
            {(rows ?? []).map((row) => (
              <tr key={row.id} className="border-b border-slate-100">
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {new Date(row.created_at).toLocaleString()}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900">{row.event_type}</td>
                <td className="px-4 py-3 text-slate-700">{row.cta_id ?? "—"}</td>
                <td className="px-4 py-3 text-slate-600">{row.package_slug ?? "—"}</td>
                <td className="max-w-md truncate px-4 py-3 text-slate-600" title={row.target_url}>
                  {row.target_url}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows?.length ? (
          <p className="p-6 text-sm text-slate-600">No events logged yet.</p>
        ) : null}
      </div>
    </div>
  );
}
