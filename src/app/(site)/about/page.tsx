import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { getBusinessSettings } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Bright Space Cleaners—Greater Cleveland residential cleaning with clear pricing and dependable service.",
};

export default async function AboutPage() {
  const business = await getBusinessSettings();

  return (
    <div className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About us"
            title="Cleaning homes across Cleveland’s west side and beyond"
            description={`${business.businessName} exists because scheduling a trustworthy clean shouldn’t feel like a second job. We invest in training, supplies, and clear communication—packages and quote requests live here; when you are ready to book, use our online booking form to schedule service.`}
          />
          <div className="mt-10 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              From North Ridgeville to Strongsville, we route teams thoughtfully
              to keep arrival windows realistic. Whether you need a deep reset,
              recurring upkeep, or a move-out that has to pass a walkthrough, we
              treat your home with the same care we would want in ours.
            </p>
            <p>
              Our team keeps packages and messaging up to date in the admin
              dashboard so the website stays aligned with how we actually scope
              visits in the field.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/quote">Get a quote</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Contact the team
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}
