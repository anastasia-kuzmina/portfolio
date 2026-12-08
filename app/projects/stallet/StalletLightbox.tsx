"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useLayoutEffect, useRef, useState } from "react";
import controls from "../ProjectShowcaseControls.module.css";
import styles from "./StalletLightbox.module.css";

export type StalletScreenshot = {
  label: string;
  basePath?: string;
  caption?: string;
  preview?: StaticImageData;
  sizes?: string;
} & (
  | { file: string; width: number; height: number }
  | { source: StaticImageData }
);

export function StalletArtwork({ screenshot, eager = false }: { screenshot: StalletScreenshot; eager?: boolean }) {
  const source = "source" in screenshot
    ? { src: screenshot.source }
    : {
      src: (screenshot.basePath ?? "/images/Stallet/discovery/") + screenshot.file.split("/").map(encodeURIComponent).join("/"),
      width: screenshot.width,
      height: screenshot.height,
    };

  return (
    <Image
      {...source}
      src={eager ? source.src : screenshot.preview ?? source.src}
      alt={screenshot.label}
      sizes={eager ? "(min-width: 1624px) 1600px, calc(100vw - 24px)" : screenshot.sizes}
      loading={eager ? "eager" : "lazy"}
      unoptimized
    />
  );
}

export function StalletLightbox({ screenshot, onClose }: { screenshot: StalletScreenshot | null; onClose: () => void }) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [actualSize, setActualSize] = useState(false);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (screenshot && element && !element.open) {
      element.showModal();
      viewport.current?.scrollTo(0, 0);
    }
  }, [screenshot]);

  return (
    <dialog
      ref={dialog}
      className={styles.lightbox}
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onClose={(event) => {
        if (event.currentTarget.open) return;
        setActualSize(false);
        onClose();
      }}
    >
      {screenshot && (
        <div className={styles.lightboxFrame}>
          <div className={styles.lightboxBar}>
            <h3 id={titleId}>{screenshot.label}</h3>
            <button type="button" className={controls.chip} aria-pressed={actualSize} onClick={() => setActualSize(!actualSize)}>Actual size</button>
            <button type="button" autoFocus className={controls.arrow} aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <div ref={viewport} className={styles.lightboxViewport} data-actual-size={actualSize} tabIndex={0} role="region" aria-label="Expanded screenshot">
            <StalletArtwork screenshot={screenshot} eager />
          </div>
        </div>
      )}
    </dialog>
  );
}
