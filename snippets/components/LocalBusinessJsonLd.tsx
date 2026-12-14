// Illustrates docs/seo.md and docs/honesty.md. In a site: src/components/LocalBusinessJsonLd.tsx
// Structured data built from the config. No aggregateRating and no review, ever.
import { site } from "@/config/site";

const hour = (value: number) => `${String(value).padStart(2, "0")}:00`;

export function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    url: site.url,
    telephone: site.phone.e164,
    areaServed: site.areaServed,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.hours.days,
      opens: hour(site.hours.opens),
      closes: hour(site.hours.closes),
    },
  };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps a value from closing the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
