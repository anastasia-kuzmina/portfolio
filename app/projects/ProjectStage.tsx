import type { ReactNode } from "react";
import styles from "./ProjectStage.module.css";

export function ProjectStage({
  id,
  number,
  title,
  children,
  accent = "orange",
  defaultOpen = false,
}: {
  id?: string;
  number: number;
  title: string;
  children: ReactNode;
  accent?: "orange" | "teal" | "lime";
  defaultOpen?: boolean;
}) {
  return (
    <details id={id} open={defaultOpen} className={styles.stage} data-accent={accent} suppressHydrationWarning>
      <summary className={styles.trigger}>
        <span>{number}. {title}</span>
        <svg className={styles.arrow} viewBox="0 0 32 32" aria-hidden="true">
          <path d="m6 6 19 19M10 25h15V10" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </summary>
      <div className={styles.panel}>{children}</div>
    </details>
  );
}
