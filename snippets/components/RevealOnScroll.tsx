// Illustrates docs/motion.md. In a site: src/components/RevealOnScroll.tsx
// Reveals, once, the elements marked with data-reveal. The look is in styles/_reveal.scss.
"use client";

import { useEffect } from "react";

export function RevealOnScroll() {
  // useEffect with [] is like ngAfterViewInit; its return is like ngOnDestroy
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only what is below the screen: nothing already visible is ever hidden
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
      (el) => el.getBoundingClientRect().top >= window.innerHeight,
    );

    const show = (el: HTMLElement) => {
      observer.unobserve(el);
      const reveal = () => {
        el.dataset.revealState = "visible";
      };
      // Photo still loading: wait, or the fade happens in an empty frame
      const img = el.querySelector("img");
      if (img && !img.complete) {
        img.addEventListener("load", reveal, { once: true });
        img.addEventListener("error", reveal, { once: true });
      } else {
        reveal();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) show(entry.target as HTMLElement);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    // Tabbing to a link that is still hidden shows its block at once
    const handleFocus = (event: FocusEvent) => {
      const hidden = (event.target as HTMLElement).closest<HTMLElement>(
        '[data-reveal-state="hidden"]',
      );
      if (hidden) show(hidden);
    };
    document.addEventListener("focusin", handleFocus);

    targets.forEach((el) => {
      el.dataset.revealState = "hidden";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", handleFocus);
      targets.forEach((el) => delete el.dataset.revealState);
    };
  }, []);

  return null;
}
