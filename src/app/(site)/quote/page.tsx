import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteLeadForm } from "./quote-lead-form";
import { getCtaSiteConfig, getPackages } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a tailored cleaning quote for your Greater Cleveland home—our team follows up quickly, and you can book online when you are ready.",
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const sp = await searchParams;
  const [packages, cta] = await Promise.all([getPackages(), getCtaSiteConfig()]);

  return (
    <div className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Get a quote
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Share a few details and we will follow up with options for your home.
            Ready to schedule right away? Use{" "}
            <a className="font-semibold text-[var(--bsc-navy-soft)] underline" href={cta.bookNowPath}>
              online booking
            </a>{" "}
            to request your cleaning appointment.
          </p>
        </div>
      </div>
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-16 text-center text-slate-600 sm:px-6 lg:px-8">
            Loading…
          </div>
        }
      >
        <QuoteLeadForm
          packages={packages}
          initialPackageSlug={sp.package}
          cta={cta}
        />
      </Suspense>
    </div>
  );
}
