import type { Metadata, Viewport } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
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

// Fonts are downloaded at build time and served from the site itself, so a
// page doesn't wait on Google Fonts. This keeps pages fast on phones, which
// search engines and voice assistants reward.
const sans = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = { themeColor: "#1E0E3B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <JsonLd data={[ORGANIZATION, WEBSITE]} />
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
