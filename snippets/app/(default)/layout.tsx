// Illustrates docs/i18n.md. In a site: src/app/(default)/layout.tsx
// Root layout of the language served at "/". Its page.tsx sits next to it.
import type { ReactNode } from "react";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { RootDocument } from "@/components/RootDocument";
import { locales, rootLocale } from "@/i18n/locales";
import { pageMetadata } from "@/i18n/metadata";

const { dict, htmlLang } = locales[rootLocale];

export const metadata = pageMetadata(rootLocale);

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      <LocalBusinessJsonLd />
      {children}
    </RootDocument>
  );
}
