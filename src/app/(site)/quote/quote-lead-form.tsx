"use client";

import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import type { CtaSiteConfig, PackageRow } from "@/types/domain";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Props = {
  packages: PackageRow[];
  initialPackageSlug?: string;
  cta: CtaSiteConfig;
};

export function QuoteLeadForm({ packages, initialPackageSlug, cta }: Props) {
  const pathname = usePathname();
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [notice, setNotice] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("loading");
    setNotice(null);
    const res = await fetch("/api/quote-leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: fd.get("full_name"),
        email: fd.get("email"),
        phone: fd.get("phone") || null,
        postal_code: fd.get("postal_code") || null,
        package_slug: fd.get("package_slug") || null,
        message: fd.get("message") || null,
        source_path: pathname,
      }),
    });
    const data = (await res.json()) as { ok?: boolean; warning?: string; error?: unknown };
    if (!res.ok) {
      setStatus("err");
      return;
    }
    setStatus("ok");
    if (data.warning) setNotice(data.warning);
    form.reset();
  }

  const defaultSlug =
    initialPackageSlug && packages.some((p) => p.slug === initialPackageSlug)
      ? initialPackageSlug
      : packages[0]?.slug ?? "";

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Card className="p-6 sm:p-8">
        <CardTitle>Request a quote</CardTitle>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Tell us a bit about your home and how to reach you. Our team will follow up
          with tailored options. When you are ready to lock a visit, you can use our
          online booking form.
        </p>
        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <div>
            <Label htmlFor="full_name">Full name</Label>
            <Input id="full_name" name="full_name" required className="mt-1" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required className="mt-1" />
          </div>
          <div>
            <Label htmlFor="phone">Phone (optional)</Label>
            <Input id="phone" name="phone" type="tel" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="postal_code">ZIP / postal code (optional)</Label>
            <Input id="postal_code" name="postal_code" className="mt-1" />
          </div>
          <div>
            <Label htmlFor="package_slug">Interested in</Label>
            <Select
              id="package_slug"
              name="package_slug"
              className="mt-1"
              defaultValue={defaultSlug}
            >
              <option value="">Not sure yet</option>
              {packages.map((p) => (
                <option key={p.id} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="message">Anything we should know?</Label>
            <Textarea id="message" name="message" rows={4} className="mt-1" />
          </div>
          <Button type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending…" : "Submit request"}
          </Button>
          {status === "ok" ? (
            <p className="text-sm font-medium text-emerald-700">{cta.quoteSuccessMessage}</p>
          ) : null}
          {notice ? (
            <p className="text-sm font-medium text-amber-800">{notice}</p>
          ) : null}
          {status === "err" ? (
            <p className="text-sm font-medium text-red-600">
              Something went wrong. Please call us or try again shortly.
            </p>
          ) : null}
        </form>
      </Card>
    </div>
  );
}
