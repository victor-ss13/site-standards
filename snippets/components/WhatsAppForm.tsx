// Illustrates docs/modules/whatsapp-form.md. In a site: src/components/WhatsAppForm.tsx
// No backend: the form builds a wa.me link and the visitor presses send in WhatsApp.
"use client";

import { useState, type ComponentProps } from "react";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/en";
import styles from "./WhatsAppForm.module.scss";

// Discriminated union: "url" only exists when kind is "blocked"
type Status = { kind: "idle" } | { kind: "opened" } | { kind: "blocked"; url: string };

export function WhatsAppForm({ t }: { t: Dictionary["form"] }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const enabled = site.whatsapp !== "";

  const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      `${t.greeting} ${data.get("name")}.`,
      `${t.serviceLine} ${data.get("service")}`,
      data.get("message"),
    ].join("\n");
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

    // No "noopener" here on purpose: with it window.open ALWAYS returns null and a
    // blocked tab cannot be told apart. The next line gives the same protection
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;

    setStatus(tab ? { kind: "opened" } : { kind: "blocked", url });
  };

  return (
    // method="dialog" outside a <dialog> submits nowhere: without JavaScript the typed
    // text does not end up in the URL
    <form className={styles.form} method="dialog" onSubmit={handleSubmit}>
      <label className={styles.field}>
        {t.name}
        <input name="name" autoComplete="name" required />
      </label>
      <label className={styles.field}>
        {t.service}
        <select name="service">
          {t.services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>
      <label className={styles.field}>
        {t.message}
        <textarea name="message" rows={4} required />
      </label>

      <button className={styles.submit} type="submit" disabled={!enabled}>
        {t.submit}
      </button>
      <p>{enabled ? t.hint : t.unavailable}</p>
      <noscript>
        <p>{t.noScript}</p>
      </noscript>

      {/* The live region exists from the start, even empty, or nothing is announced */}
      <p className={styles.status} role="status">
        {status.kind === "opened" && t.opened}
        {status.kind === "blocked" && (
          <>
            {t.blocked}{" "}
            <a href={status.url} target="_blank" rel="noopener noreferrer">
              {t.openLink}
            </a>
          </>
        )}
      </p>
    </form>
  );
}
