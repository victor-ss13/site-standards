// Illustrates docs/i18n.md and docs/pitfalls.md. In a site: src/app/global-not-found.tsx
// With one root layout per language the 404 uses none of them: it builds its own <html>.
// Needs experimental.globalNotFound in next.config.ts.
import type { Metadata } from "next";
import { ContactButton } from "@/components/ContactButton";
import { RootDocument } from "@/components/RootDocument";
import { locales, rootLocale } from "@/i18n/locales";

const { dict, htmlLang } = locales[rootLocale];

// Next adds noindex to the 404 by itself
export const metadata: Metadata = { title: dict.notFound.metaTitle };

export default function GlobalNotFound() {
  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      <main id="main" className="container">
        <h1>{dict.notFound.title}</h1>
        <p>{dict.notFound.text}</p>
        <ContactButton labels={dict.common} />
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <Link> here would also send JavaScript to the home page */}
        <a href="/">{dict.notFound.home}</a>
      </main>
    </RootDocument>
  );
}
