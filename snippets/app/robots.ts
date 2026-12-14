// Illustrates docs/seo.md. In a site: src/app/robots.ts
import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

// Crawling stays allowed in preview: a crawler has to read a page to see its noindex
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site.preview ? undefined : new URL("/sitemap.xml", site.url).href,
  };
}
