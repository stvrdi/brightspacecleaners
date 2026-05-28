import { updateContactSubmissionStatusForm } from "../actions";
import { AdminDemoListPlaceholder } from "@/components/admin/admin-demo-list-placeholder";
import { Button } from "@/components/ui/button";
import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { createClient } from "@/lib/supabase/server";

const statuses = ["new", "read", "archived"] as const;

export default async function AdminContactSubmissionsPage() {
  if (isAdminLocalDemo()) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Contact submissions</h1>
        <p className="mt-2 text-sm text-slate-600">
          Messages from the contact form — not available in local preview.
        </p>
        <div className="mt-8">
          <AdminDemoListPlaceholder name="contact submissions" />
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("contact_submissions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Contact submissions</h1>
        <p className="mt-2 text-sm text-slate-600">Inbound messages from the public contact page.</p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">When</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Message</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {(rows ?? []).map((row) => (
              <tr key={row.id} className="border-b border-slate-100 align-top">
                <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                  {new Date(row.created_at).toLocaleString()}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900">{row.full_name}</td>
                <td className="px-4 py-3 text-slate-700">{row.email}</td>
                <td className="max-w-xs px-4 py-3 text-slate-600">
                  <span className="line-clamp-3">{row.message}</span>
                </td>
                <td className="px-4 py-3">
                  <form action={updateContactSubmissionStatusForm} className="flex flex-wrap items-center gap-2">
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
        {!rows?.length ? (
          <p className="p-6 text-sm text-slate-600">No contact submissions yet.</p>
        ) : null}
      </div>
    </div>
  );
}
