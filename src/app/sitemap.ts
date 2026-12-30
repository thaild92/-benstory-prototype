import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { projects } from "@/lib/projects";
import { siteUrl } from "@/lib/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/portfolios", "/about", "/privacy", ...projects.map(p => "/portfolios/" + p.slug)];
  return paths.flatMap(path => locales.map(locale => ({
    url: new URL('/' + locale + path, siteUrl).href,
    alternates: { languages: Object.fromEntries(locales.map(lang => [lang, new URL('/' + lang + path, siteUrl).href])) },
  })));
}
