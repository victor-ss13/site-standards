// Illustrates docs/i18n.md. In a site: src/i18n/locales.ts
import { en, type Dictionary } from "@/i18n/en";

// To add a language: add it here, write its dictionary and add app/[lang]/
export type Locale = "en";

type LocaleInfo = {
  dict: Dictionary;
  htmlLang: string; // <html lang> and hreflang
  ogLocale: string; // og:locale
  name: string; // the language's name, written in that language
};

// The language served at "/". A Brazilian site sets "pt" here
export const rootLocale: Locale = "en";

export const locales: Record<Locale, LocaleInfo> = {
  en: { dict: en, htmlLang: "en", ogLocale: "en_US", name: "English" },
};

export const allLocales = Object.keys(locales) as Locale[];

export const pathFor = (locale: Locale) => (locale === rootLocale ? "/" : `/${locale}`);

// Languages that get a URL prefix: every one but the root
export const prefixedLocales = allLocales.filter((locale) => locale !== rootLocale);

export const isPrefixedLocale = (value: string): value is Locale =>
  (prefixedLocales as string[]).includes(value);
