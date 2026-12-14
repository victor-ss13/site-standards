// Illustrates docs/i18n.md. In a site: src/components/LanguageSwitcher.tsx
// No JavaScript: <details> opens by itself and each language is a plain link.
import { allLocales, locales, pathFor, type Locale } from "@/i18n/locales";
import styles from "./LanguageSwitcher.module.scss";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  if (allLocales.length < 2) return null;

  return (
    <details className={styles.root}>
      <summary className={styles.current}>
        {/* The accessible name contains the visible code (WCAG 2.5.3) */}
        <span className="sr-only">{label}: </span>
        {locale.toUpperCase()}
      </summary>
      <ul className={styles.list}>
        {allLocales.map((code) => (
          <li key={code}>
            <a
              className={styles.option}
              href={pathFor(code)}
              lang={locales[code].htmlLang} // read in its own language
              hrefLang={locales[code].htmlLang}
              aria-current={code === locale ? "page" : undefined}
            >
              {locales[code].name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
