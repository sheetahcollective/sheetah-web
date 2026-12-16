import type { Metadata, Viewport } from "next";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { LAUNCHED, ORGANIZATION, SITE_DESCRIPTION, SITE_NAME, SITE_URL, WEBSITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Sheetah · Every bit of woo nearby, in one search", template: "%s · Sheetah" },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  // Search engines are kept out until launch. See lib/site.ts.
  robots: LAUNCHED ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: "/brand/eye.png" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    title: "Sheetah · Every bit of woo nearby, in one search",
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1E0E3B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700;0,800;0,900;1,400;1,700;1,800&display=swap"
        />
      </head>
      <body>
        <JsonLd data={[ORGANIZATION, WEBSITE]} />
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
