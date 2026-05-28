import type { Metadata } from "next";
import { getBusinessSettings } from "@/lib/data/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Bright Space Cleaners collects, uses, and protects your information on this site.",
};

export default async function PrivacyPage() {
  const business = await getBusinessSettings();

  return (
    <div className="bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <h1 className="font-heading text-3xl font-semibold text-[var(--bsc-navy-ink)]">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-slate-500">Last updated: April 21, 2026</p>
        <div className="mt-8 space-y-4 text-base leading-relaxed text-slate-600">
          <p>
            {business.businessName} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
            runs this website to share service information, collect quote requests, and
            help you get in touch. This policy describes what we may collect, how we use
            it, and your choices. When you use third-party services (for example, online
            booking or payments), their terms and privacy practices also apply.
          </p>
          <p>
            We may update this page from time to time. Continued use of the site after
            changes means you accept the updated policy. For questions, contact us at the
            email or phone shown in the site footer.
          </p>
        </div>
      </div>
    </div>
  );
}
