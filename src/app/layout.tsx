import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "House Cleaning, Greater Cleveland | Bright Space Cleaners",
    template: "%s | Bright Space Cleaners",
  },
  description:
    "Reliable home cleaning in Greater Cleveland, including Westlake, Avon, Bay Village, and North Olmsted. Get a quote or book online in minutes.",
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "House Cleaning, Greater Cleveland | Bright Space Cleaners",
    description:
      "Reliable home cleaning in Greater Cleveland. Licensed & insured, 5.0 rated. Home cleaning, maid service, and transparent packages for the West Side and Northeast Ohio.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full scroll-smooth`}
    >
      <body className="flex min-h-full flex-col bg-[var(--background)] font-sans text-[var(--foreground)] antialiased">
        {children}
      </body>
    </html>
  );
}
