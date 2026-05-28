import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import { getBusinessSettings, getServiceAreaNames } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Bright Space Cleaners for Greater Cleveland residential cleaning questions and scheduling help.`,
};

export default async function ContactPage() {
  const [business, cities] = await Promise.all([
    getBusinessSettings(),
    getServiceAreaNames("footer"),
  ]);

  return (
    <div className="bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Let’s talk about your home
          </h1>
          <p className="mt-4 text-slate-600">
            Prefer email? Reach us at{" "}
            <a
              className="font-semibold text-[var(--bsc-blue)] hover:underline"
              href={`mailto:${business.supportEmail}`}
            >
              {business.supportEmail}
            </a>
            . For fastest pricing, start a{" "}
            <a className="font-semibold text-[var(--bsc-blue)] hover:underline" href="/quote">
              custom quote
            </a>
            .
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-slate-900">Phone</dt>
              <dd className="text-slate-600">{business.phone}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Service area</dt>
              <dd className="text-slate-600">{cities.join(", ")}</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
