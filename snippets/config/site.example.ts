// Illustrates docs/architecture.md and docs/seo.md. In a site: src/config/site.ts
// Business data, not copy. Like an Angular environment.ts, but committed: none of it is secret.

export type ContactMethod = "call" | "whatsapp";

export const site = {
  url: "https://oakline.example", // production URL: base of canonical and share image URLs
  name: "Oakline Home Services", // never translated
  // true = noindex on every page, no sitemap entries and the preview notice
  preview: true as boolean,
  // The main action of the site
  contact: "call" as ContactMethod,
  phone: {
    display: "(202) 555-0147", // as shown on screen
    e164: "+12025550147", // as dialed
  },
  // Digits only, with country code. Empty string = WhatsApp not set up
  whatsapp: "12025550147" as string,
  // Whole hours, 0 to 23
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: 9,
    closes: 17,
  },
  areaServed: "Springfield area",
} as const;
