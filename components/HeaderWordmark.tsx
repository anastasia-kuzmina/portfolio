"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const name = "Anastasia\nKUZMINA";

export function HeaderWordmark({ accent }: { accent?: "orange" | "teal" | "lime" }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return <span className={styles.wordmark}>{name}</span>;
  }

  return (
    <Link
      href="/"
      aria-label="Anastasia Kuzmina — Back to home"
      className={`${styles.wordmark} ${styles.wordmarkLink}`}
      data-accent={accent}
    >
      {name}
    </Link>
  );
}
