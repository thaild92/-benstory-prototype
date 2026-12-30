import type { Metadata } from "next";
import { locales, type Locale } from "./i18n";
const raw = process.env.NEXT_PUBLIC_SITE_URL;
export const siteUrl = new URL(raw || "http://localhost:3000");
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" && Boolean(raw);
export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const canonical = new URL('/' + locale + path, siteUrl);
  return {
    title: title + " | BENSTORY", description,
    metadataBase: siteUrl,
    alternates: {
      canonical,
      languages: { ...Object.fromEntries(locales.map(lang => [lang, new URL('/' + lang + path, siteUrl)])), "x-default": new URL('/en' + path, siteUrl) }
    },
    openGraph: { title, description, url: canonical, siteName: "BENSTORY", locale, type: "website" },
    robots: { index: allowIndexing, follow: allowIndexing },
  };
}
