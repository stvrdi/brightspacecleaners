export function AdminDemoListPlaceholder({ name }: { name: string }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">
      No live <span className="font-medium text-slate-800">{name}</span> in local preview.
      Connect Supabase and run the migration to load real rows.
    </div>
  );
}
