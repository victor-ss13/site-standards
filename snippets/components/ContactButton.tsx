// Illustrates docs/accessibility.md. In a site: src/components/ContactButton.tsx
// The main action: call or WhatsApp, as set in config/site.ts.
import { site } from "@/config/site";
import styles from "./ContactButton.module.scss";

type ContactButtonProps = {
  labels: { call: string; whatsapp: string; newTab: string };
};

export function ContactButton({ labels }: ContactButtonProps) {
  if (site.contact === "whatsapp" && site.whatsapp) {
    return (
      <a
        className={styles.button}
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {labels.whatsapp}
        <span className="sr-only"> {labels.newTab}</span>
      </a>
    );
  }

  return (
    <a className={styles.button} href={`tel:${site.phone.e164}`}>
      {/* The number stays in one piece */}
      {labels.call} <span className={styles.number}>{site.phone.display}</span>
    </a>
  );
}
