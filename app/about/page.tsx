import type { Metadata } from "next";
import Link from "next/link";
import { AboutContent } from "../../components/AboutContent";
import styles from "../../components/About.module.css";

export const metadata: Metadata = { title: "About | Portfolio" };

export default function AboutPage() {
  return (
    <main className={`${styles.panel} ${styles.page}`}>
      <Link className={styles.close} href="/">CLOSE</Link>
      <AboutContent />
    </main>
  );
}
