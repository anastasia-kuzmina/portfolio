"use client";

import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import styles from "./About.module.css";

export function AboutDialog({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    dialog.showModal();
    return () => dialog.close();
  }, []);

  async function dismiss() {
    const dialog = ref.current;
    if (!dialog || dialog.hasAttribute("data-closing")) return;

    dialog.setAttribute("data-closing", "");
    await Promise.allSettled(
      dialog.getAnimations().map((animation) => animation.finished),
    );

    if (dialog.isConnected && dialog.open) router.back();
  }

  return (
    <dialog
      ref={ref}
      aria-label="About Anastasia Kuzmina"
      className={`${styles.panel} ${styles.dialog}`}
      onCancel={(event) => {
        event.preventDefault();
        void dismiss();
      }}
    >
      <button className={styles.close} type="button" onClick={dismiss}>
        CLOSE
      </button>
      {children}
    </dialog>
  );
}
