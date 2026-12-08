"use client";

import { type KeyboardEvent, useRef } from "react";
import styles from "./ProjectShowcaseControls.module.css";

export const SHOWCASE_THEMES = ["light", "dark"] as const;
export type ShowcaseTheme = (typeof SHOWCASE_THEMES)[number];

const labels = {
  page: { tabs: "Website pages", navigation: "Page navigation" },
  section: { tabs: "Design system sections", navigation: "Section navigation" },
  discovery: { tabs: "Discovery sections", navigation: "Discovery navigation" },
  prototype: { tabs: "Platform prototypes", navigation: "Prototype navigation" },
};

export function ProjectShowcaseControls({
  options,
  activeIndex,
  id,
  theme,
  onSelect,
  onThemeChange,
  itemName,
}: {
  options: readonly { slug: string; label: string }[];
  activeIndex: number;
  id: string;
  theme?: ShowcaseTheme;
  onSelect: (index: number) => void;
  onThemeChange?: (theme: ShowcaseTheme) => void;
  itemName: keyof typeof labels;
}) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = options.length;
  const step = (direction: number) => (activeIndex + direction + total) % total;

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLButtonElement) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const onTab = event.target.role === "tab";
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = step(-1); break;
      case "ArrowRight": next = step(1); break;
      case "Home": if (!onTab) return; next = 0; break;
      case "End": if (!onTab) return; next = total - 1; break;
      default: return;
    }

    event.preventDefault();
    onSelect(next);
    if (onTab) tabs.current[next]?.focus();
  }

  return (
    <div className={styles.toolbar} onKeyDown={handleKeys}>
      <div className={styles.tabs} role="tablist" aria-label={labels[itemName].tabs}>
        {options.map(({ slug, label }, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={slug}
              id={`${id}-${slug}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${id}-preview`}
              tabIndex={active ? 0 : -1}
              ref={(element) => { tabs.current[index] = element; }}
              className={styles.chip}
              onClick={() => onSelect(index)}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className={styles.actions}>
        {onThemeChange && (
          <div className={styles.segmented} role="group" aria-label="Preview theme">
            {SHOWCASE_THEMES.map((mode) => (
              <button
                key={mode}
                type="button"
                className={styles.segment}
                aria-pressed={theme === mode}
                onClick={() => onThemeChange(mode)}
              >
                <span aria-hidden="true">{mode === "light" ? "☀" : "☾"}</span>
                {mode === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
        )}
        <div className={styles.navigation} role="group" aria-label={labels[itemName].navigation}>
          <button type="button" className={styles.arrow} aria-label={`Previous ${itemName}`} onClick={() => onSelect(step(-1))}>←</button>
          <span className={styles.counter} aria-live="polite">{activeIndex + 1} / {total}</span>
          <button type="button" className={styles.arrow} aria-label={`Next ${itemName}`} onClick={() => onSelect(step(1))}>→</button>
        </div>
      </div>
    </div>
  );
}
