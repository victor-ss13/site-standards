// Illustrates docs/i18n.md. In a site: src/i18n/en.ts
// Every visible or spoken text lives here, never inside a component.

export const en = {
  meta: {
    title: "Oakline Home Services: deck and fence repair",
    description: "Deck and fence repair for homes in the Springfield area.",
    shareImageAlt: "Repaired wooden deck",
  },
  a11y: {
    skipToContent: "Skip to content",
    language: "Language",
  },
  common: {
    call: "Call",
    whatsapp: "Message on WhatsApp",
    newTab: "(opens in a new tab)",
  },
  nav: {
    label: "Page sections",
    menu: "Menu",
    close: "Close",
  },
  footer: {
    // Shown while site.preview is true
    previewNotice: "Preview version, not yet published by the business.",
  },
  hero: {
    imageAlt: "Illustrative photo of a wooden deck",
  },
  form: {
    name: "Name",
    service: "Service",
    services: ["Deck repair", "Fence repair", "Something else"],
    message: "Message",
    submit: "Continue on WhatsApp",
    hint: "WhatsApp opens with your message ready. Press send there to deliver it.",
    unavailable: "WhatsApp is not set up yet. Please call instead.",
    noScript: "This form needs JavaScript. You can call us instead.",
    greeting: "Hi, my name is",
    serviceLine: "Service:",
    opened: "WhatsApp opened in a new tab. Press send there to deliver your message.",
    blocked: "Your browser blocked the new tab.",
    openLink: "Open WhatsApp",
  },
  notFound: {
    metaTitle: "Page not found: Oakline Home Services",
    title: "This page isn't here.",
    text: "The link may be old or mistyped.",
    home: "Back to home",
  },
};

// The base language defines the shape: a missing key in another language breaks the build
export type Dictionary = typeof en;
