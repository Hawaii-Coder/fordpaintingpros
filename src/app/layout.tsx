import type { Metadata } from "next";
import { Oswald, Source_Sans_3 } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { SiteEffects } from "@/components/SiteEffects";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title:
    "Ford Painting Professionals | Wahiawa, HI · Painting · Waterproofing · Concrete Spall Repair",
  description:
    "Ford Painting Professionals — Dean Ford's Wahiawa-based painting, waterproofing, and concrete spall repair team. Serving all of Oahu since 2003. Residential, commercial, high rise, town home & military housing. Licensed CT-25781. Free estimates: (808) 216-0272.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${oswald.variable} ${sourceSans.variable}`}
        suppressHydrationWarning
      >
        <SiteEffects />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
