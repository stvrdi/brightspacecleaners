import { TrackedTextLink } from "@/components/analytics/tracked-text-link";
import { SiteFooterCta } from "@/components/site-footer-cta";
import { getSiteLogoInfo } from "@/lib/brand/site-logo";
import {
  getBusinessSettings,
  getCtaSiteConfig,
  getServiceAreaNames,
} from "@/lib/data/site-data";
import { Lock, Shield, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function quoteHrefForCity(quotePath: string, city: string) {
  const sep = quotePath.includes("?") ? "&" : "?";
  return `${quotePath}${sep}from=footer&city=${encodeURIComponent(city)}`;
}

function telHref(phone: string) {
  const d = phone.replace(/\D/g, "");
  if (d.length === 10) return `tel:+1${d}`;
  if (d.length === 11 && d[0] === "1") return `tel:+${d}`;
  return `tel:${phone.replace(/\s/g, "")}`;
}

const TRUST_BADGES: {
  label: string;
  icon: LucideIcon;
  useStar?: boolean;
}[] = [
  { label: "Licensed & insured", icon: Shield },
  { label: "5.0 customer rating", icon: Star, useStar: true },
  { label: "Secure booking", icon: Lock },
];

export async function SiteFooter() {
  const [business, cities, cta] = await Promise.all([
    getBusinessSettings(),
    getServiceAreaNames("footer"),
    getCtaSiteConfig(),
  ]);
  const logo = getSiteLogoInfo();
  const quotePath = cta.getQuotePath || "/quote";
  const bookPath = cta.bookNowPath || "/book-now";
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--bsc-border)] bg-[var(--bsc-navy)] text-slate-300">
      <SiteFooterCta quotePath={quotePath} bookPath={bookPath} />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:gap-10">
          <div>
            {logo.src ? (
              <div className="inline-flex rounded-xl bg-white/[0.08] p-2.5 ring-1 ring-white/12">
                {logo.kind === "mark" ? (
                  <Image
                    src={logo.src}
                    alt={`${business.businessName} — home cleaning in Greater Cleveland, Ohio logo`}
                    width={200}
                    height={200}
                    loading="lazy"
                    className="h-16 w-auto sm:h-20"
                  />
                ) : (
                  <div className="relative h-16 w-16 overflow-hidden sm:h-20 sm:w-20">
                    <Image
                      src={logo.src}
                      alt={`${business.businessName} — home cleaning in Greater Cleveland, Ohio logo`}
                      fill
                      loading="lazy"
                      className="object-cover object-left"
                      sizes="(max-width: 640px) 64px, 80px"
                    />
                  </div>
                )}
              </div>
            ) : null}
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-400">
              Trusted home cleaning across Greater Cleveland. Quotes start here—booking
              and payment handled securely.
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2" role="list" aria-label="Trust highlights">
              {TRUST_BADGES.map(({ label, icon: Icon, useStar }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-slate-300/95"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/[0.08] text-[var(--bsc-gold-bright)] ring-1 ring-white/10">
                    {useStar ? (
                      <Star
                        className="h-2.5 w-2.5 fill-amber-400/90 text-amber-500"
                        strokeWidth={0.3}
                        aria-hidden
                      />
                    ) : (
                      <Icon className="h-2.5 w-2.5" strokeWidth={1.9} aria-hidden />
                    )}
                  </span>
                  {label}
                </li>
              ))}
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2" role="list" aria-label="Service areas">
              {cities.map((city) => (
                <li key={city}>
                  <TrackedTextLink
                    href={quoteHrefForCity(quotePath, city)}
                    trackId="footer_service_area_chip"
                    className="group inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-slate-400 transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08] hover:text-slate-200 hover:shadow-[0_4px_14px_rgba(0,0,0,0.2)]"
                  >
                    {city}
                  </TrackedTextLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--bsc-gold)]">
              Quick links
            </p>
            <ul className="mt-3 space-y-1 text-sm">
              <li>
                <Link
                  className="inline-flex min-h-[44px] items-center text-slate-400 touch-manipulation transition duration-200 hover:text-white hover:underline hover:decoration-white/30 hover:underline-offset-2"
                  href="/packages"
                >
                  Packages &amp; Pricing
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-[44px] items-center text-slate-400 touch-manipulation transition duration-200 hover:text-white hover:underline hover:decoration-white/30 hover:underline-offset-2"
                  href={quotePath}
                >
                  Get a Quote
                </Link>
              </li>
              <li>
                <TrackedTextLink
                  className="inline-flex min-h-[44px] items-center text-slate-400 touch-manipulation transition duration-200 hover:text-white hover:underline hover:decoration-white/30 hover:underline-offset-2"
                  href={bookPath}
                  trackId="footer_quick_book_now"
                >
                  Book Now
                </TrackedTextLink>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-[44px] items-center text-slate-400 touch-manipulation transition duration-200 hover:text-white hover:underline hover:decoration-white/30 hover:underline-offset-2"
                  href="/locations"
                >
                  Service areas
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-[44px] items-center text-slate-400 touch-manipulation transition duration-200 hover:text-white hover:underline hover:decoration-white/30 hover:underline-offset-2"
                  href="/blog"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  className="inline-flex min-h-[44px] items-center text-slate-400 touch-manipulation transition duration-200 hover:text-white hover:underline hover:decoration-white/30 hover:underline-offset-2"
                  href="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--bsc-gold)]">
              Contact
            </p>
            <ul className="mt-3 space-y-1 text-sm text-slate-400">
              <li>
                <a
                  href={telHref(business.phone)}
                  className="inline-flex min-h-[48px] flex-col justify-center text-slate-200 touch-manipulation transition duration-200 hover:text-white sm:min-h-0"
                >
                  <span className="text-slate-500">Call or text: </span>
                  <span className="font-semibold text-slate-100">{business.phone}</span>
                </a>
              </li>
              <li>
                <a
                  className="inline-flex min-h-[44px] items-center break-all text-slate-300 touch-manipulation transition duration-200 hover:text-white"
                  href={`mailto:${business.supportEmail}`}
                >
                  <span className="text-slate-500">Email: </span>
                  {business.supportEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 space-y-4 border-t border-white/10 pt-8 text-center sm:text-left">
          <div className="flex flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-baseline sm:gap-4">
            <p>
              &copy; {year} {business.businessName}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
              <Link
                className="text-slate-400 transition hover:text-white hover:underline hover:decoration-white/30"
                href="/privacy"
              >
                Privacy Policy
              </Link>
              <span className="text-slate-600" aria-hidden>
                &middot;
              </span>
              <Link
                className="text-slate-400 transition hover:text-white hover:underline hover:decoration-white/30"
                href="/terms"
              >
                Terms
              </Link>
            </div>
          </div>
          <p className="text-center text-[11px] text-slate-500 sm:text-left">
            Secure online booking with Bright Space Cleaners
          </p>
        </div>
      </div>
    </footer>
  );
}
