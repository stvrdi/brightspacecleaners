import { createPackage, deletePackageForm, updatePackage } from "../actions";
import { getPackagesAdmin } from "@/lib/data/site-data";
import { Button } from "@/components/ui/button";
import { stringArrayFromJson } from "@/lib/utils/json";

export default async function AdminPackagesPage() {
  const packages = await getPackagesAdmin();

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Packages</h1>
        <p className="mt-2 text-sm text-slate-600">
          Edit copy, pricing, online booking links, and feature bullets—changes appear
          on the public site after save.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Add package</h2>
        <form action={createPackage} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            name="slug"
            required
            placeholder="slug (e.g. spring-refresh)"
            className="h-10 rounded-lg border border-slate-200 px-2 text-sm"
          />
          <input
            name="name"
            placeholder="Display name"
            className="h-10 rounded-lg border border-slate-200 px-2 text-sm"
          />
          <input
            name="short_description"
            placeholder="Short description"
            className="h-10 rounded-lg border border-slate-200 px-2 text-sm sm:col-span-2"
          />
          <input
            name="base_price_cents"
            type="number"
            placeholder="Base price (cents)"
            defaultValue={14900}
            className="h-10 rounded-lg border border-slate-200 px-2 text-sm"
          />
          <input
            name="estimated_hours"
            type="number"
            step={0.25}
            placeholder="Est. hours"
            defaultValue={3}
            className="h-10 rounded-lg border border-slate-200 px-2 text-sm"
          />
          <Button type="submit" className="sm:col-span-2">
            Create draft package
          </Button>
        </form>
      </section>

      <div className="space-y-8">
        {packages.map((pkg) => {
          const lines = stringArrayFromJson(pkg.inclusions);
          const featureLinesDefault =
            pkg.featureLabels?.join("\n") ?? lines.join("\n");
          return (
            <form
              key={pkg.id}
              action={updatePackage}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <input type="hidden" name="id" value={pkg.id} />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    {pkg.slug}
                  </p>
                  <input
                    name="name"
                    defaultValue={pkg.name}
                    className="mt-1 w-full max-w-md text-xl font-semibold text-slate-900 border-b border-transparent hover:border-slate-200 focus:border-[var(--bsc-blue)] focus:outline-none"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input type="checkbox" name="is_active" defaultChecked={pkg.is_active} />
                  Active
                </label>
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Short description
                  </label>
                  <textarea
                    name="short_description"
                    defaultValue={pkg.short_description ?? ""}
                    className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Long description
                  </label>
                  <textarea
                    name="description"
                    defaultValue={pkg.description ?? ""}
                    className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                    rows={2}
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-600">
                    Ideal use case
                  </label>
                  <textarea
                    name="ideal_use_case"
                    defaultValue={pkg.ideal_use_case ?? ""}
                    className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                    rows={2}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-slate-600">
                      Base price (cents)
                    </label>
                    <input
                      name="base_price_cents"
                      type="number"
                      defaultValue={pkg.base_price_cents}
                      className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600">
                      Est. hours
                    </label>
                    <input
                      name="estimated_hours"
                      type="number"
                      step={0.25}
                      defaultValue={pkg.estimated_hours ?? ""}
                      className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-600">
                      Sort order
                    </label>
                    <input
                      name="sort_order"
                      type="number"
                      defaultValue={pkg.sort_order}
                      className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-medium text-slate-600">
                      Online booking URL (optional override)
                    </label>
                    <input
                      name="housecall_booking_url"
                      type="url"
                      placeholder="https://…"
                      defaultValue={pkg.housecall_booking_url ?? ""}
                      className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-medium text-slate-600">
                      Booking service / job type ID (optional)
                    </label>
                    <input
                      name="housecall_service_id"
                      defaultValue={pkg.housecall_service_id ?? ""}
                      className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <label className="text-xs font-medium text-slate-600">
                  Feature bullets (one per line — shown on the public site when set)
                </label>
                <textarea
                  name="feature_lines"
                  defaultValue={featureLinesDefault}
                  className="mt-1 w-full rounded-lg border border-slate-200 p-2 text-sm"
                  rows={6}
                />
              </div>
              <div className="mt-4">
                <label className="text-xs font-medium text-slate-600">
                  Inclusions (JSON string array — fallback if feature list is empty)
                </label>
                <textarea
                  name="inclusions"
                  defaultValue={JSON.stringify(lines, null, 2)}
                  className="mt-1 w-full rounded-lg border border-slate-200 p-2 font-mono text-xs"
                  rows={6}
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button type="submit">Save package</Button>
              </div>
            </form>
          );
        })}
      </div>

      <section className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-600">
        <p className="font-semibold text-slate-900">Delete a package</p>
        <p className="mt-1">
          Removing a package cannot be undone. Prefer toggling inactive for seasonal
          offers.
        </p>
        <ul className="mt-3 space-y-2">
          {packages.map((p) => (
            <li key={p.id} className="flex items-center justify-between gap-2">
              <span>{p.name}</span>
              <form action={deletePackageForm}>
                <input type="hidden" name="id" value={p.id} />
                <Button type="submit" variant="ghost" className="text-red-600">
                  Delete
                </Button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
