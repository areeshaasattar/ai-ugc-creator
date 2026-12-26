import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

/**
 * Fonts are self-hosted from src/fonts instead of fetched from Google Fonts at
 * build time. Google intermittently serves extensionless `/l/font?kit=...`
 * URLs, which crashes next/font's URL parser and silently falls back to a
 * system font. Local files keep the typography deterministic and offline-safe.
 *
 * Both families ship as variable fonts — one file covers every weight in use.
 */
const cormorant = localFont({
  src: [
    { path: "../fonts/cormorant-latin.woff2", weight: "300 700", style: "normal" },
    { path: "../fonts/cormorant-latin-ext.woff2", weight: "300 700", style: "normal" },
    { path: "../fonts/cormorant-italic-latin.woff2", weight: "300 700", style: "italic" },
    { path: "../fonts/cormorant-italic-latin-ext.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = localFont({
  src: [
    { path: "../fonts/manrope-latin.woff2", weight: "200 800", style: "normal" },
    { path: "../fonts/manrope-latin-ext.woff2", weight: "200 800", style: "normal" },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.url),
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.brand.shortName}`,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.brand.shortName }],
  creator: siteConfig.brand.shortName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.brand.shortName,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0c0b",
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-ink text-cream">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
