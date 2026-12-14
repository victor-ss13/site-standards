// Illustrates docs/modules/steps.md and docs/motion.md. In a site: src/components/StepsLine.tsx
// Server Component: the line is CSS only. The wrapped content reads the same without it.
import type { ReactNode } from "react";
import styles from "./StepsLine.module.scss";

export function StepsLine({ children }: { children: ReactNode }) {
  return (
    <div className={styles.wrapper}>
      {children}
      <span className={styles.line} aria-hidden="true" />
    </div>
  );
}
