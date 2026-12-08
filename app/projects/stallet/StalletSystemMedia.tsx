"use client";

import { type ReactNode, useState } from "react";
import { StalletArtwork, StalletLightbox, type StalletScreenshot } from "./StalletLightbox";
import styles from "./StalletSystem.module.css";

type MediaGroups = Record<"brandbook" | "carousel" | "posts" | "reels", StalletScreenshot[]>;

export function StalletSystemMedia({ assets, children }: { assets: MediaGroups; children: ReactNode }) {
  const [selected, setSelected] = useState<StalletScreenshot | null>(null);

  function artwork(image: StalletScreenshot) {
    return (
      <button type="button" className={styles.mediaButton} aria-label={`Expand ${image.label}`} onClick={() => setSelected(image)}>
        <StalletArtwork screenshot={image} />
      </button>
    );
  }

  return (
    <>
      <section aria-labelledby="stallet-brand-input" className="grid gap-5">
        <div className="grid gap-2">
          <h3 id="stallet-brand-input" className="case-heading text-h4">Existing brand identity</h3>
          <p className="case-copy">
            Core logotype, seasonal color system, and typography received from the brand designer—the foundation translated into web components below.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {assets.brandbook.map(image => (
            <figure key={image.label} className="grid min-w-0 gap-3">
              {artwork(image)}
              <figcaption className="case-copy">{image.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {children}

      <section aria-labelledby="stallet-social-assets" className="grid min-w-0 gap-8 min-[744px]:gap-10">
        <h3 id="stallet-social-assets" className="case-heading text-h3">Scalable social media assets</h3>

        <div className="grid min-w-0 gap-3">
          <h4 id="stallet-weekly-carousel" className="case-heading text-h4">Denna vecka på Stallet</h4>
          <p className="case-copy">
            Seamless multi-slide carousel template—repeating graphic motifs and color blocks connect each week&apos;s lineup across slides.
          </p>
          <div className={styles.carouselStrip} role="region" aria-labelledby="stallet-weekly-carousel" tabIndex={0}>
            {assets.carousel.map(image => <div key={image.label}>{artwork(image)}</div>)}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="grid min-w-0 content-start gap-3 lg:col-span-5">
            <h4 className="case-heading text-h4">Event posts</h4>
            <p className="case-copy">
              High-contrast typographic lockup and modular diagonal &apos;Fri entré&apos; banners keep event details legible over diverse artist photography.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {assets.posts.map(image => <div key={image.label}>{artwork(image)}</div>)}
            </div>
          </div>
          <div className="grid min-w-0 content-start gap-3 lg:col-span-7">
            <h4 className="case-heading text-h4">Reel sequence</h4>
            <p className="case-copy">
              Four-frame storyboard for an animated reel.
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {assets.reels.map(image => <div key={image.label} className="min-w-0">{artwork(image)}</div>)}
            </div>
          </div>
        </div>
      </section>

      <StalletLightbox screenshot={selected} onClose={() => setSelected(null)} />
    </>
  );
}
