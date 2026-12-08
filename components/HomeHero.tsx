"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { GradientBulb } from "./GradientBulb";
import { settleHomeHeroEntrance, startHomeHeroEntrance } from "./homeHeroEntrance";
import styles from "./HomeHero.module.css";

const POINTER_RANGE = 28;
const SCROLL_TRAVEL = 64;
const SCROLL_FADE = 0.8;
const LERP = 0.06;

export function HomeHero({ header, intro }: { header: ReactNode; intro: ReactNode }) {
  const pathname = usePathname();
  const hero = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (pathname !== "/") settleHomeHeroEntrance(hero.current);
    else if (hero.current) startHomeHeroEntrance(hero.current);
  }, [pathname]);

  useEffect(() => {
    const pair = glow.current;
    if (!pair) return;
    const pairStyle = pair.style;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let pointerX = 0;
    let pointerY = 0;
    let x = 0;
    let y = 0;
    let opacity = 1;
    let frame = 0;

    function update() {
      frame = 0;
      const progress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      const targetX = pointerX * (1 - progress);
      const targetY = pointerY * (1 - progress) + progress * SCROLL_TRAVEL;
      const targetOpacity = 1 - progress * SCROLL_FADE;

      x += (targetX - x) * LERP;
      y += (targetY - y) * LERP;
      opacity += (targetOpacity - opacity) * LERP;
      const moving = Math.abs(targetX - x) > 0.05 ||
        Math.abs(targetY - y) > 0.05 ||
        Math.abs(targetOpacity - opacity) > 0.001;

      pairStyle.transform = `translate3d(${moving ? x : targetX}px, ${moving ? y : targetY}px, 0)`;
      pairStyle.opacity = String(moving ? opacity : targetOpacity);

      if (moving) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function movePointer(event: PointerEvent) {
      if (!finePointer.matches || event.pointerType !== "mouse") return;
      pointerX = (2 * event.clientX / window.innerWidth - 1) * POINTER_RANGE;
      pointerY = (2 * event.clientY / window.innerHeight - 1) * POINTER_RANGE;
      schedule();
    }

    function resetPointer() {
      pointerX = 0;
      pointerY = 0;
      schedule();
    }

    function stop() {
      window.removeEventListener("pointermove", movePointer);
      document.documentElement.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resetPointer);
      finePointer.removeEventListener("change", resetPointer);
      cancelAnimationFrame(frame);
      frame = 0;
      pointerX = pointerY = x = y = 0;
      opacity = 1;
      pairStyle.removeProperty("transform");
      pairStyle.removeProperty("opacity");
    }

    function configure() {
      stop();
      if (reducedMotion.matches) {
        settleHomeHeroEntrance(hero.current);
        return;
      }
      window.addEventListener("pointermove", movePointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", resetPointer);
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", resetPointer);
      finePointer.addEventListener("change", resetPointer);
      schedule();
    }

    configure();
    reducedMotion.addEventListener("change", configure);
    return () => {
      reducedMotion.removeEventListener("change", configure);
      stop();
    };
  }, []);

  return (
    <div ref={hero} className={`${styles.hero} relative isolate grid h-dvh grid-rows-[minmax(5rem,1fr)_auto]`}>
      <GradientBulb motionRef={glow} />
      <div className={`${styles.masthead} [container-type:size]`}>{header}</div>
      <div
        className={`${styles.intro} px-(--page-padding-inline) pt-2 pb-[16px] min-[744px]:pb-[40px]`}
        onAnimationEnd={(event) => {
          if (event.target instanceof HTMLParagraphElement) settleHomeHeroEntrance(hero.current);
        }}
      >
        {intro}
      </div>
    </div>
  );
}
