// Illustrates docs/modules/nav-menu.md. In a site: src/components/NavMenu.tsx
// Put it inside a header with position: sticky or relative: the panel hangs from it.
"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./NavMenu.module.scss";

type NavMenuProps = {
  links: readonly { href: string; label: string }[];
  labels: { label: string; menu: string; close: string };
};

export function NavMenu({ links, labels }: NavMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null); // like @ViewChild
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const isOutside = (target: EventTarget | null) => !rootRef.current?.contains(target as Node);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // A tap outside, or keyboard focus leaving the menu, closes it
    const onOutside = (event: Event) => {
      if (isOutside(event.target)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [open]);

  return (
    <div ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? labels.close : labels.menu}
      </button>

      <nav id="primary-nav" className={styles.nav} data-open={open} aria-label={labels.label}>
        <ul className={styles.list}>
          {links.map((link) => (
            <li key={link.href}>
              <a className={styles.link} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
