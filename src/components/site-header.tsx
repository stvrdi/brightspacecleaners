import { TrackedButtonLink } from "@/components/analytics/tracked-button-link";
import { getSiteLogoInfo } from "@/lib/brand/site-logo";
import { getBusinessSettings, getCtaSiteConfig } from "@/lib/data/site-data";
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/packages", label: "Packages & Pricing" },
  { href: "/quote", label: "Get a Quote" },
  { href: "/book-now", label: "Book Now" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const [business, cta] = await Promise.all([
    getBusinessSettings(),
    getCtaSiteConfig(),
  ]);
  const logo = getSiteLogoInfo();
  const quotePath = cta.getQuotePath || "/quote";
  const bookPath = cta.bookNowPath || "/book-now";
  const navResolved = nav.map((item) => {
    if (item.href === "/quote") return { ...item, href: quotePath };
    if (item.href === "/book-now") return { ...item, href: bookPath };
    return item;
  });

  return (
    <header className="sticky top-0 z-50 overflow-visible border-b border-[var(--bsc-border)] bg-white/[0.88] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset] backdrop-blur-lg backdrop-saturate-125">
      <div className="mx-auto flex max-w-6xl flex-nowrap items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
        <Link
          href="/"
          className="order-first flex min-w-0 max-w-[min(100%,12.5rem)] items-center justify-start sm:max-w-[14rem] md:max-w-[16rem]"
        >
          <span className="sr-only">{business.businessName}</span>
          {logo.src ? (
            <Image
              src={logo.src}
              alt="Bright Space Cleaners — house cleaning and home cleaning in Greater Cleveland, Ohio"
              width={400}
              height={160}
              priority
              sizes="(max-width: 640px) 40vw, 200px"
              className="block h-20 w-auto max-h-28 max-w-full object-contain object-left sm:h-24 md:h-28"
            />
          ) : (
            <span className="font-heading text-lg font-semibold text-[var(--bsc-navy-ink)]">
              {business.businessName}
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex">
          {navResolved.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-md px-3 py-2 text-[12px] font-semibold tracking-wide text-[var(--bsc-slate)] transition-colors duration-200 hover:bg-slate-900/[0.035] hover:text-[var(--bsc-navy-ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex">
          <TrackedButtonLink href={quotePath} variant="secondary" size="sm" trackId="header_get_quote">
            Get a Quote
          </TrackedButtonLink>
          <TrackedButtonLink href={bookPath} size="sm" trackId="header_book_now">
            Book Now
          </TrackedButtonLink>
        </div>

        <details className="relative shrink-0 md:hidden">
          <summary className="flex min-h-[44px] min-w-[44px] cursor-pointer list-none items-center justify-center rounded-[10px] border border-[var(--bsc-border)] bg-white p-2 text-[var(--bsc-navy-ink)] shadow-[var(--shadow-sm)] marker:hidden touch-manipulation [&::-webkit-details-marker]:hidden">
            <Menu className="h-[1.15rem] w-[1.15rem]" aria-hidden />
            <span className="sr-only">Open menu</span>
          </summary>
          <div className="absolute right-0 z-50 mt-2 w-[min(100vw-2rem,17rem)] rounded-xl border border-[var(--bsc-border-strong)] bg-white p-2 shadow-[var(--shadow-lg)] backdrop-blur-xl">
            {navResolved.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block min-h-[44px] rounded-lg px-3 py-3 text-[13px] font-semibold leading-snug text-[var(--bsc-navy-soft)] touch-manipulation hover:bg-slate-900/[0.04]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 space-y-2 border-t border-[var(--bsc-border)] pt-2">
              <TrackedButtonLink
                href={quotePath}
                variant="secondary"
                size="md"
                className="w-full"
                trackId="header_mobile_get_quote"
              >
                Get a Quote
              </TrackedButtonLink>
              <TrackedButtonLink href={bookPath} size="md" className="w-full" trackId="header_mobile_book_now">
                Book Now
              </TrackedButtonLink>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
