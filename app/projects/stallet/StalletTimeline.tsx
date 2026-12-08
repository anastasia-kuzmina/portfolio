"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import styles from "./StalletTimeline.module.css";

const LINE_DURATION_MS = 2200;
const STEP_STAGGER_MS = 240;
const CARD_REVEAL_DURATION_MS = 650;
const NODE_REVEAL_DURATION_MS = 450;
const VERTICAL_LINE_DURATION_MS = 700;

const STALLET_TIMELINE_STEPS = [
  {
    title: "Audit & brief",
    description: "Audited the existing site and aligned on audiences, goals, and roadmap.",
    icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M14 2v6h6l-6-6 M14 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-1 2 3 3",
  },
  {
    title: "Benchmarking",
    description: "Studied peer music venues for event listings, ticketing, and artist cards.",
    icon: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16 8l-2.5 5.5L8 16l2.5-5.5L16 8Z",
  },
  {
    title: "Wireframing",
    description: "Built low-fidelity wireframes to validate structure and get client sign-off.",
    icon: "M3 4h18v6H3zM3 14h6v6H3zM13 14h8v6h-8z",
  },
  {
    title: "UI system",
    description: "Translated brand guidelines into a modular design system, built step by step.",
    icon: "m12 2 10 5-10 5L2 7l10-5Zm10 10-10 5-10-5m20 5-10 5-10-5",
  },
  {
    title: "Core screens",
    description: "Designed the filterable home page (grid/list) and flexible event page.",
    icon: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  },
  {
    title: "AI prototyping",
    description: "Used AI tools to rapidly prototype location, restaurant, and rental pages.",
    icon: "m9 2 1.8 5.2L16 9l-5.2 1.8L9 16l-1.8-5.2L2 9l5.2-1.8L9 2Zm9 11 1.2 3.8L23 18l-3.8 1.2L18 23l-1.2-3.8L13 18l3.8-1.2L18 13Zm1-11v6m-3-3h6",
  },
  {
    title: "Refinement",
    description: "Manually refined AI prototypes to unify hierarchy and design system polish.",
    icon: "M3 6h5m4 0h9M3 12h10m4 0h4M3 18h3m4 0h11M8 3v6m9 0v6M6 15v6",
  },
] as const;

const REVEAL_THRESHOLD = 0.2;

export function StalletTimeline() {
  const timeline = useRef<HTMLOListElement>(null);
  const [mode, setMode] = useState<"horizontal" | "vertical">();
  const [started, setStarted] = useState(false);
  const [lastReached, setLastReached] = useState(-1);

  useEffect(() => {
    const list = timeline.current;
    if (!list || typeof IntersectionObserver === "undefined") return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    function watchTimeline() {
      if (!list) return;
      observer?.disconnect();

      if (reducedMotion.matches) {
        setMode(undefined);
        return;
      }

      if (desktop.matches) {
        setMode("horizontal");
        observer = new IntersectionObserver(([entry], currentObserver) => {
          if (entry.intersectionRatio < REVEAL_THRESHOLD) return;
          setStarted(true);
          currentObserver.disconnect();
        }, { threshold: REVEAL_THRESHOLD });
        observer.observe(list);
        return;
      }

      setMode("vertical");
      const stepObserver = new IntersectionObserver((entries, currentObserver) => {
        for (const entry of entries) {
          if (entry.intersectionRatio < REVEAL_THRESHOLD) continue;
          const index = Number(entry.target.getAttribute("data-index"));
          setLastReached((previous) => Math.max(previous, index));
          currentObserver.unobserve(entry.target);
        }
      }, { threshold: REVEAL_THRESHOLD });
      observer = stepObserver;
      list.querySelectorAll("li").forEach((step) => stepObserver.observe(step));
    }

    watchTimeline();
    desktop.addEventListener("change", watchTimeline);
    reducedMotion.addEventListener("change", watchTimeline);

    return () => {
      observer?.disconnect();
      desktop.removeEventListener("change", watchTimeline);
      reducedMotion.removeEventListener("change", watchTimeline);
    };
  }, []);

  return (
    <section aria-labelledby="stallet-timeline" className="mt-16 grid gap-8 min-[744px]:mt-20">
      <h2 id="stallet-timeline" className="text-h2">Project timeline</h2>
      <ol
        ref={timeline}
        role="list"
        className={styles.timeline}
        data-mode={mode}
        data-started={started}
        style={{
          "--line-duration": `${LINE_DURATION_MS}ms`,
          "--step-stagger": `${STEP_STAGGER_MS}ms`,
          "--card-reveal-duration": `${CARD_REVEAL_DURATION_MS}ms`,
          "--node-reveal-duration": `${NODE_REVEAL_DURATION_MS}ms`,
          "--vertical-line-duration": `${VERTICAL_LINE_DURATION_MS}ms`,
        } as CSSProperties}
      >
        {STALLET_TIMELINE_STEPS.map(({ title, description, icon }, index) => (
          <li
            key={title}
            data-index={index}
            data-reached={index <= lastReached}
            data-segment-reached={index < lastReached}
            className={styles.step}
            style={{ "--step-index": index } as CSSProperties}
          >
            <span className={styles.stem} aria-hidden="true" />
            <span className={styles.node} aria-hidden="true" />
            <article className={styles.card}>
              <div className="flex items-center gap-2 font-mono text-metatext text-accent-lime">
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="font-display text-base font-bold leading-tight text-off-white">{title}</h3>
              <p className="text-body-sm text-opacity-3">{description}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
