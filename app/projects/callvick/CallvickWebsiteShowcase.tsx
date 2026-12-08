"use client";

import Image from "next/image";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { ProjectShowcaseControls, SHOWCASE_THEMES, type ShowcaseTheme } from "../ProjectShowcaseControls";
import controls from "../ProjectShowcaseControls.module.css";
import styles from "./CallvickWebsiteShowcase.module.css";

const DEVICES = ["desktop", "mobile"] as const;
type Device = (typeof DEVICES)[number];

const DEFAULT_THEME: ShowcaseTheme = "dark";
const IMAGE_BASE = "/images/callvick/pages";
const IMAGE_EXTENSION = "png";
const DEVICE_ASSETS = {
  desktop: { suffix: "desktop", width: 1440, label: "Desktop" },
  mobile: { suffix: "mob", width: 390, label: "Mobile" },
};

const WEBSITE_PAGES = [
  { slug: "home", label: "Home", folder: "home page", heights: { dark: [2570, 4106], light: [2572, 4106] } },
  { slug: "product", label: "Product", folder: "product page", heights: { dark: [4194, 6435], light: [4194, 6435] } },
  { slug: "solutions", label: "Solutions", folder: "solutions", heights: { dark: [3222, 4939], light: [3222, 4939] } },
  { slug: "about", label: "About", folder: "about", heights: { dark: [3610, 5314], light: [3615, 5372] } },
  { slug: "contact", label: "Contact", folder: "contact", heights: { dark: [1492, 2008], light: [1492, 2008] } },
] as const;

type WebsitePage = (typeof WEBSITE_PAGES)[number];

function mockup(page: WebsitePage, theme: ShowcaseTheme, device: Device) {
  const { suffix, width } = DEVICE_ASSETS[device];
  return {
    src: `${IMAGE_BASE}/${encodeURIComponent(page.folder)}/${page.slug}-${theme}-${suffix}.${IMAGE_EXTENSION}`,
    width,
    height: page.heights[theme][DEVICES.indexOf(device)],
  };
}

function DevicePreview({
  page,
  previousPage,
  theme,
  device,
  visibleOnMobile,
  revision,
}: {
  page: WebsitePage;
  previousPage: WebsitePage | null;
  theme: ShowcaseTheme;
  device: Device;
  visibleOnMobile: boolean;
  revision: number;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const lastScrollTop = useRef(0);
  const [exploredRevision, setExploredRevision] = useState(-1);
  const [canScroll, setCanScroll] = useState(false);
  const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
  const { label } = DEVICE_ASSETS[device];

  useLayoutEffect(() => {
    const frame = viewport.current;
    const content = canvas.current;
    if (!frame || !content) return;

    const measure = () => setCanScroll(frame.scrollHeight > frame.clientHeight + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(content);
    measure();
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const frame = viewport.current;
    if (!frame) return;

    lastScrollTop.current = frame.scrollTop;
    frame.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [revision]);

  const currentSrc = mockup(page, theme, device).src;
  const hasLoadedPage = SHOWCASE_THEMES.some((mode) => loaded.has(mockup(page, mode, device).src));
  const crossfade = previousPage && (hasLoadedPage ? "entering" : "pending");

  return (
    <div className={styles.device} data-mobile-visible={visibleOnMobile}>
      <div className={styles.deviceLabel} aria-hidden="true">{label}</div>
      <div className={styles.deviceBody}>
        <div
          className={styles.scrollport}
          role="region"
          aria-label={`${label} preview`}
          tabIndex={0}
          ref={viewport}
          onScroll={(event) => {
            const top = event.currentTarget.scrollTop;
            if (top > lastScrollTop.current + 1) setExploredRevision(revision);
            lastScrollTop.current = top;
          }}
        >
          <div className={styles.canvas} ref={canvas}>
            {previousPage && (
              <div className={styles.outgoing} aria-hidden="true" data-theme={theme}>
                <Image {...mockup(previousPage, theme, device)} alt="" unoptimized />
              </div>
            )}
            <div className={styles.imagePair} key={revision} data-transition={crossfade || undefined}>
              {SHOWCASE_THEMES.map((mode) => {
                const asset = mockup(page, mode, device);
                const active = mode === theme;
                const visible = loaded.has(currentSrc) || !hasLoadedPage ? active : loaded.has(asset.src);

                return (
                  <div key={mode} className={styles.mockup} data-visible={visible} data-theme={mode} aria-hidden={!active}>
                    <Image
                      {...asset}
                      alt={active ? `Callvick ${page.label} page in ${theme} mode on ${label.toLowerCase()}` : ""}
                      loading="eager"
                      unoptimized
                      onLoad={() => setLoaded((paths) => paths.has(asset.src) ? paths : new Set(paths).add(asset.src))}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className={styles.hint} data-visible={canScroll && exploredRevision !== revision} aria-hidden="true">
          Scroll to explore
        </div>
      </div>
    </div>
  );
}

export function CallvickWebsiteShowcase() {
  const [selection, setSelection] = useState({ index: 0, previous: null as number | null, revision: 0 });
  const [theme, setTheme] = useState<ShowcaseTheme>(DEFAULT_THEME);
  const [mobileDevice, setMobileDevice] = useState<Device>("mobile");
  const id = useId();
  const total = WEBSITE_PAGES.length;
  const page = WEBSITE_PAGES[selection.index];
  const previousPage = selection.previous === null ? null : WEBSITE_PAGES[selection.previous];

  function select(index: number) {
    setSelection((current) => index === current.index
      ? current
      : { index, previous: current.index, revision: current.revision + 1 });
  }

  function step(direction: number) {
    return (selection.index + direction + total) % total;
  }

  return (
    <div className={controls.showcase} aria-label="Callvick website showcase">
      <ProjectShowcaseControls
        options={WEBSITE_PAGES}
        activeIndex={selection.index}
        id={id}
        theme={theme}
        onSelect={select}
        onThemeChange={setTheme}
        itemName="page"
      />
      <div id={`${id}-preview`} className={styles.stage} role="tabpanel" aria-labelledby={`${id}-${page.slug}`}>
        <div
          className={styles.deviceToggle}
          onKeyDown={(event) => {
            if (!(event.target instanceof HTMLButtonElement) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            select(step(event.key === "ArrowLeft" ? -1 : 1));
          }}
        >
          <div className={controls.segmented} role="group" aria-label="Preview device">
            {DEVICES.map((device) => (
              <button
                key={device}
                type="button"
                className={controls.segment}
                aria-pressed={mobileDevice === device}
                onClick={() => setMobileDevice(device)}
              >
                {DEVICE_ASSETS[device].label}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.devices}>
          {DEVICES.map((device) => (
            <DevicePreview
              key={device}
              device={device}
              page={page}
              previousPage={previousPage}
              theme={theme}
              visibleOnMobile={mobileDevice === device}
              revision={selection.revision}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
