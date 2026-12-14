// Illustrates docs/i18n.md. In a site: src/app/[lang]/layout.tsx
// Add this folder only when the site has a second language: with a single language the
// static export refuses it (see the doc).
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { RootDocument } from "@/components/RootDocument";
import { isPrefixedLocale, locales, prefixedLocales } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

// Only the languages in i18n/locales.ts are built; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.map((lang) => ({ lang }));
}

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return pageMetadata(lang);
}

export default async function RootLayout({ children, params }: Props & { children: ReactNode }) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  const { dict, htmlLang } = locales[lang];

  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      <LocalBusinessJsonLd />
      {children}
    </RootDocument>
  );
}
