// Illustrates docs/seo.md. In a site: src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { allLocales, pathFor } from "@/i18n/locales";

// Required by the static export: written as a file at build time
export const dynamic = "force-static";

// In preview the file is written empty and robots.txt does not point to it
export default function sitemap(): MetadataRoute.Sitemap {
  if (site.preview) return [];
  return allLocales.map((locale) => ({ url: new URL(pathFor(locale), site.url).href }));
}
