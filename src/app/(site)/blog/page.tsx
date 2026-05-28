import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Home cleaning tips, seasonal checklists, and guides for homeowners in Greater Cleveland. New articles on the way.",
  openGraph: {
    title: "Blog | Bright Space Cleaners",
    description:
      "Home cleaning and Greater Cleveland home care—articles and tips coming soon.",
  },
};

export default function BlogPage() {
  return (
    <div className="bsc-section-y mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--bsc-slate-muted)]">
        <span className="text-[var(--bsc-gold)]">·</span> Blog
      </p>
      <h1 className="font-heading mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--bsc-navy-ink)] sm:text-[2rem] sm:leading-tight">
        Cleaning &amp; home care in Greater Cleveland
      </h1>
      <p className="mt-4 text-pretty text-[15px] leading-relaxed text-[var(--bsc-slate)] sm:text-base">
        We are building a resource for Cleveland-area homeowners: seasonal checklists, deep
        clean prep, and West Side and Northeast Ohio service spotlights. For now, explore{" "}
        <Link
          className="font-semibold text-[var(--bsc-cta-primary)] underline decoration-[var(--bsc-cta-primary)]/25 underline-offset-2 transition-colors hover:text-[var(--bsc-cta-primary-hover)]"
          href="/packages"
        >
          packages &amp; pricing
        </Link>{" "}
        or{" "}
        <Link
          className="font-semibold text-[var(--bsc-cta-primary)] underline decoration-[var(--bsc-cta-primary)]/25 underline-offset-2 transition-colors hover:text-[var(--bsc-cta-primary-hover)]"
          href="/quote"
        >
          get a home cleaning quote
        </Link>
        .
      </p>
    </div>
  );
}
