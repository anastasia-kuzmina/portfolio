"use client";

import { useEffect, useRef } from "react";

const WALKTHROUGH = "/images/Stallet/stallet-desktop-walkthrough.mp4";
const POSTER = "/images/Stallet/stallet-desktop-walkthrough-poster.jpg";
const VISIBLE_THRESHOLD = 0.35;

export function StalletWalkthrough() {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = player.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!video || reducedMotion.matches) return;

    const initialScrollY = window.scrollY;
    let hasScrolled = false;
    let isVisible = false;

    function startIfVisible() {
      if (!video || !hasScrolled || !isVisible || reducedMotion.matches) return;

      stopWatching();
      void video.play().catch(() => {
        // The native controls remain available if the browser blocks scroll-triggered playback.
      });
    }

    function onScroll() {
      if (window.scrollY !== initialScrollY) hasScrolled = true;
      startIfVisible();
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting && entry.intersectionRatio >= VISIBLE_THRESHOLD;
      startIfVisible();
    }, { threshold: VISIBLE_THRESHOLD });

    function stopWatching() {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      video?.removeEventListener("play", stopWatching);
    }

    observer.observe(video);
    window.addEventListener("scroll", onScroll, { passive: true });
    video.addEventListener("play", stopWatching);
    return stopWatching;
  }, []);

  return (
    <video
      ref={player}
      className="block aspect-[715/464.372] w-full rounded-card-lg bg-background object-cover"
      aria-label="Stallet desktop website walkthrough"
      poster={POSTER}
      preload="none"
      muted
      playsInline
      controls
    >
      <source src={WALKTHROUGH} type="video/mp4" />
    </video>
  );
}
