import type { Metadata } from "next";
import { getBusinessSettings } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the Bright Space Cleaners website.",
};

export default async function TermsPage() {
  const business = await getBusinessSettings();

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="font-heading text-3xl font-semibold text-[var(--bsc-navy-ink)]">
          Terms of use
        </h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: April 21, 2026</p>
        <div className="mt-8 space-y-4 text-base leading-relaxed text-slate-600">
          <p>
            By using this website, you agree to use it only for lawful purposes and in a
            way that does not infringe the rights of others. Content is provided for
            general information. Package descriptions, service areas, and prices may
            change; a confirmed quote or booking sets the final terms of service.
          </p>
          <p>
            {business.businessName} and its operators are not liable for any indirect
            or consequential damages arising from your use of this site, except where
            prohibited by law. For the full terms of a cleaning visit, refer to
            documentation provided when you book or sign an agreement. Questions:
            use the contact information in the footer.
          </p>
        </div>
      </div>
    </div>
  );
}
