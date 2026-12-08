"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./RentoutsAnimation.module.css";

type Bounds = readonly [x: number, y: number, width: number, height: number];
type Size = readonly [width: number, height: number];

const stageSize = [648, 661] as const;
const homeSize = [545, 526] as const;

function position([x, y, width, height]: Bounds, [parentWidth, parentHeight]: Size): CSSProperties {
  return {
    left: `${(x / parentWidth) * 100}%`,
    top: `${(y / parentHeight) * 100}%`,
    width: `${(width / parentWidth) * 100}%`,
    height: `${(height / parentHeight) * 100}%`,
  };
}

function Artwork({
  name,
  bounds,
  parent,
  className,
}: {
  name: string;
  bounds: Bounds;
  parent: Size;
  className?: string;
}) {
  return (
    <div className={`${styles.layer} ${className ?? ""}`} style={position(bounds, parent)}>
      <Image src={`/images/rentouts/${name}.png`} alt="" fill unoptimized loading="eager" />
    </div>
  );
}

function artworkSizes(width: number) {
  // The animation is full width below 744px and occupies 648 of the 1293 grid column units above it.
  return `(min-width: 1395px) ${width}px, (min-width: 744px) calc((100vw - 102px) * ${width} / 1293), (min-width: 680px) ${width}px, calc((100vw - 32px) * ${width} / 648)`;
}

const heroSizes = artworkSizes(homeSize[0]);
const searchResultsSizes = artworkSizes(216);

// Each popup scales around the frame center. The artwork extends past its frame to include the exported shadow.
const popups = [
  { name: "add-images", frame: [0, 64, 109, 105], art: [0, 0, 109, 105], timing: styles.addImages },
  { name: "add-questions", frame: [539, 211, 109, 105], art: [0, 0, 109, 105], timing: styles.addQuestions },
  { name: "step-1", frame: [43, 544, 169, 116], art: [-22.96, -22.96, 222.9, 177.91], timing: styles.steps },
  { name: "step-2", frame: [233, 544, 169, 116], art: [-26.47, -26.47, 231.15, 184.94], timing: styles.steps },
  { name: "step-3", frame: [423, 544, 169, 117], art: [-29.41, -29.41, 238.05, 191.82], timing: styles.steps },
] as const;

export function RentoutsAnimation() {
  const stage = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    const initialScrollY = window.scrollY;
    let active = true;
    let assetsReady = false;
    let hasScrolled = false;

    function startIfVisible() {
      if (!active || !assetsReady || !hasScrolled || !element) return;

      const bounds = element.getBoundingClientRect();
      const visibleHeight = Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0);
      if (visibleHeight < bounds.height * 0.35) return;

      stopWatching();
      setPlaying(true);
    }

    function onScroll() {
      if (window.scrollY !== initialScrollY) hasScrolled = true;
      startIfVisible();
    }

    const observer = new IntersectionObserver(startIfVisible, { threshold: 0.35 });

    function stopWatching() {
      active = false;
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    }

    observer.observe(element);
    window.addEventListener("scroll", onScroll, { passive: true });

    const images = Array.from(element.querySelectorAll("img"));
    void Promise.allSettled(images.map((image) => image.decode())).then(() => {
      assetsReady = true;
      startIfVisible();
    });

    return stopWatching;
  }, []);

  return (
    <figure className={styles.preview}>
      <div
        ref={stage}
        className={styles.stage}
        data-playing={playing ? "" : undefined}
        role="img"
        aria-label="Rentouts demo. The homepage searches for Col, shows suggestions, and reveals the image and question tools and three listing steps."
      >
        <div className={`${styles.layer} ${styles.home}`} style={position([47, 0, 545, 526], stageSize)}>
          <div className="flex flex-col gap-0">
            {/* Clip the navigation export's one-pixel bottom stroke at its native aspect ratio. */}
            <div className="aspect-[1088/72] overflow-hidden">
              <Image src="/images/rentouts/home-navigation.png" alt="" width={1088} height={73} className="block h-auto w-full" sizes={heroSizes} unoptimized loading="eager" />
            </div>
            <Image src="/images/rentouts/home-hero.png" alt="" width={1088} height={454} className="block h-auto w-full" sizes={heroSizes} unoptimized loading="eager" />
          </div>
          <Artwork name="home-featured" bounds={[1, 264, 544, 262]} parent={homeSize} />
          <p className={`${styles.layer} ${styles.headline}`} style={position([96, 112, 357, 22], homeSize)}>
            Find your perfect apartment in Sri Lanka
          </p>
          <div className={`${styles.layer} ${styles.allRentals}`} style={position([257, 185.96, 52, 9.08], homeSize)}>
            See all rentals
            <Image src="/images/rentouts/all-rentals-arrow.svg" alt="" width={10} height={10} unoptimized />
          </div>
          <div className={`${styles.layer} ${styles.searchStack}`} style={position([166, 147, 204, 148], homeSize)}>
            <div className={styles.search}>
              <span className={styles.query}>
                <span className={styles.letter}>C</span>
                <span className={styles.letter}>o</span>
                <span className={styles.letter}>l</span>
                <span className={styles.caret} />
              </span>
              <span
                className={`${styles.layer} ${styles.searchButton}`}
                style={position([158.81, 2.27, 42.18, 21.18], [204, 26])}
              >
                Search
              </span>
            </div>
            <div className={styles.results}>
              {/* Crop the export's baked-in shadow while keeping its original pixels. */}
              <Image
                src="/images/rentouts/search-results.png"
                alt=""
                width={432}
                height={263}
                sizes={searchResultsSizes}
                className={styles.resultsArtwork}
                style={position([-6, -4, 216, 131.5], [204, 120])}
                unoptimized
                loading="eager"
              />
            </div>
          </div>
        </div>

        {popups.map(({ name, frame, art, timing }) => (
          <div key={name} className={`${styles.layer} ${styles.popup} ${timing}`} style={position(frame, stageSize)}>
            <Artwork name={name} bounds={art} parent={[frame[2], frame[3]]} />
          </div>
        ))}
      </div>
    </figure>
  );
}
