import { redirect } from "next/navigation";

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const sp = await searchParams;
  const slug = typeof sp.package === "string" ? sp.package : undefined;
  const dest = slug ? `/book-now?package=${encodeURIComponent(slug)}` : "/book-now";
  redirect(dest);
}
