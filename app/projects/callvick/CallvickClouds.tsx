"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./CallvickOverview.module.css";

const SMALL_CLOUD_BOTTOM_PX = 100;
const SMALL_CLOUD_RISE_DESKTOP_PX = 100;
const SMALL_CLOUD_RISE_MOBILE_PX = 60;
const LAUGH_SHIFT_X_PX = -32;
const ANIMATION_DURATION_MS = 600;
const SCROLL_TRIGGER_PX = 24;

const artwork = "/images/callvick/";

export function CallvickClouds() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const update = () => {
      stage.toggleAttribute("data-scrolled", window.scrollY > SCROLL_TRIGGER_PX);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div
      ref={stageRef}
      className={styles.cloudStage}
      style={{
        "--small-cloud-bottom": SMALL_CLOUD_BOTTOM_PX,
        "--small-cloud-rise-desktop": SMALL_CLOUD_RISE_DESKTOP_PX + "px",
        "--small-cloud-rise-mobile": SMALL_CLOUD_RISE_MOBILE_PX + "px",
        "--laugh-shift": LAUGH_SHIFT_X_PX + "px",
        "--cloud-duration": ANIMATION_DURATION_MS + "ms",
      } as CSSProperties}
      aria-hidden="true"
    >
      <Image className={styles.bigCloud} src={artwork + "big-cloud.svg"} alt="" width={916} height={592} unoptimized />
      <div className={styles.smallCloud}>
        <Image className={styles.cloudArt} src={artwork + "small-cloud.svg"} alt="" width={476} height={308} unoptimized />
        <Image className={styles.laugh} src={artwork + "laugh.svg"} alt="" width={171} height={171} unoptimized />
      </div>
    </div>
  );
}
