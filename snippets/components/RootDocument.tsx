// Illustrates docs/i18n.md and docs/accessibility.md. In a site: src/components/RootDocument.tsx
// The <html> shared by every root layout and by the 404: only the language changes.
import type { ReactNode } from "react";
import "@/styles/globals.scss";

type RootDocumentProps = {
  lang: string;
  skipLabel: string;
  children: ReactNode;
};

export function RootDocument({ lang, skipLabel, children }: RootDocumentProps) {
  return (
    // Fonts are per site: put the next/font variable classes on <html>
    <html lang={lang}>
      <body>
        {/* First focusable element: skips the header. Every page needs <main id="main"> */}
        <a className="skip-link" href="#main">
          {skipLabel}
        </a>
        {children}
      </body>
    </html>
  );
}
