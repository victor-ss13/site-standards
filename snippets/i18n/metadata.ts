// Illustrates docs/seo.md and docs/i18n.md. In a site: src/i18n/metadata.ts
import type { Metadata } from "next";
import { site } from "@/config/site";
import { allLocales, locales, pathFor, rootLocale, type Locale } from "./locales";

// Built by scripts/make-share-image.mjs. No text in it, so every language shares it
const shareImage = { url: "/images/share.jpg", width: 1200, height: 630 };

// hreflang, only when there is more than one language
function languageAlternates(): Metadata["alternates"] {
  if (allLocales.length < 2) return undefined;
  const languages = Object.fromEntries(
    allLocales.map((locale) => [locales[locale].htmlLang, pathFor(locale)]),
  );
  return { languages: { ...languages, "x-default": pathFor(rootLocale) } };
}

export function pageMetadata(locale: Locale): Metadata {
  const { dict, ogLocale } = locales[locale];
  const { title, description, shareImageAlt } = dict.meta;

  return {
    metadataBase: new URL(site.url), // makes the URLs below absolute
    title,
    description,
    robots: site.preview ? { index: false, follow: false } : undefined,
    alternates: languageAlternates(),
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: pathFor(locale),
      locale: ogLocale,
      images: [{ ...shareImage, alt: shareImageAlt }],
    },
    // Next fills the Twitter title, description and image from openGraph
    twitter: { card: "summary_large_image" },
  };
}
