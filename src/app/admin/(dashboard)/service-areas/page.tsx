import { updateServiceAreaForm } from "../actions";
import { AdminDemoListPlaceholder } from "@/components/admin/admin-demo-list-placeholder";
import { Button } from "@/components/ui/button";
import { isAdminLocalDemo } from "@/lib/auth/admin-local";
import { getServiceAreasAdmin } from "@/lib/data/site-data";

export default async function AdminServiceAreasPage() {
  if (isAdminLocalDemo()) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Service areas</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage cities for the homepage and footer — not available in local preview.
        </p>
        <div className="mt-8">
          <AdminDemoListPlaceholder name="service areas" />
        </div>
      </div>
    );
  }

  const areas = await getServiceAreasAdmin();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Service areas</h1>
        <p className="mt-2 text-sm text-slate-600">
          Toggle visibility on the homepage and footer. Slugs are fixed from seed data.
        </p>
      </div>

      <div className="space-y-6">
        {areas.map((a) => (
          <form
            key={a.id}
            action={updateServiceAreaForm}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <input type="hidden" name="id" value={a.id} />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">{a.slug}</p>
                <input
                  name="name"
                  defaultValue={a.name}
                  className="mt-1 w-full max-w-xs text-lg font-semibold text-slate-900"
                />
              </div>
              <Button type="submit">Save</Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-6 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" name="is_active" defaultChecked={a.is_active} />
                Active
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="show_on_homepage" defaultChecked={a.show_on_homepage} />
                Show on homepage
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="show_in_footer" defaultChecked={a.show_in_footer} />
                Show in footer
              </label>
              <div>
                <label className="text-xs font-medium text-slate-600">Sort order</label>
                <input
                  name="sort_order"
                  type="number"
                  defaultValue={a.sort_order}
                  className="mt-1 w-24 rounded-lg border border-slate-200 p-1 text-sm"
                />
              </div>
            </div>
          </form>
        ))}
      </div>
    </div>
  );
}
