"use client";

import Image from "next/image";
import { type CSSProperties, useId, useLayoutEffect, useRef, useState } from "react";
import { ProjectShowcaseControls } from "../ProjectShowcaseControls";
import controls from "../ProjectShowcaseControls.module.css";
import styles from "./CallvickPlatform.module.css";

type Artwork = {
  src: string;
  width: number;
  height: number;
  displayWidth?: number;
  alt: string;
};

const platformAssets = "/images/callvick/platform/";
const userFlow: Artwork = {
  src: platformAssets + "user%20flow.png",
  width: 3076,
  height: 3642,
  displayWidth: 769,
  alt: "Callvick platform user flow showing sign-in options and the workspace hierarchy for accounts, the Knowledge Base, organizations, and the working area.",
};

const PLATFORM_PROTOTYPE_TABS = [
  {
    slug: "logging-in",
    label: "Logging in",
    caption: "Email/password and SSO authentication flows (Google, Apple, Slack, Discord) designed for fast onboarding into team workspaces.",
    images: [
      { src: platformAssets + "logging-in.png", width: 1470, height: 648, alt: "Sign-up, sign-in, and password reset screens showing password and single sign-on options." },
    ],
  },
  {
    slug: "navigation",
    label: "Navigation",
    caption: "Fixed 240px sidebar architecture organizing Account, Knowledge Base, and Organizations—built to scale without crowding the working area.",
    images: [
      { src: platformAssets + "navigation.png", width: 2612, height: 1870, alt: "Workspace sidebar components and three navigation states with different branches expanded." },
    ],
  },
  {
    slug: "documentation",
    label: "Documentation",
    caption: "Core document-ingestion workflow that parses files and URLs into editable, indexed blocks (text, images, and YouTube embeds) synced with the Q&A database.",
    images: [
      { src: platformAssets + "documentation.png", width: 4096, height: 2929, alt: "Knowledge Base document workflow showing the document list, document detail, editing dialog, and confirmation dialog." },
    ],
  },
] as const;

const prototypingHighlights = [
  {
    title: "Desktop-first scope",
    copy: "Because Callvick is primarily operated from work computers, we scoped the initial release as a desktop-first web application, keeping design and engineering focused on the core work environment.",
  },
  {
    title: "Scalable layout shell",
    copy: "Paired a fixed 240px sidebar navigation with a fluid 12-column workspace grid so new modules can be added cleanly as the product grows.",
  },
  {
    title: "Priority workflows first",
    copy: "Started prototyping with the three highest-impact journeys—authentication, workspace navigation, and Knowledge Base documentation—where uploaded files and URLs are parsed into indexed blocks for easier editing and direct Q&A integration.",
  },
];

type LightboxContent = { image: Artwork; title: string };

export function CallvickPlatform() {
  const panelId = useId();
  const dialogTitle = useId();
  const [active, setActive] = useState(0);
  const [canScroll, setCanScroll] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxContent>();
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const previewContent = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogViewport = useRef<HTMLDivElement>(null);
  const prototype = PLATFORM_PROTOTYPE_TABS[active];

  useLayoutEffect(() => {
    const frame = viewport.current;
    const content = previewContent.current;
    if (!frame || !content) return;

    const measure = () => setCanScroll(frame.scrollHeight > frame.clientHeight + 1);
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(content);
    measure();
    return () => observer.disconnect();
  }, []);

  function select(index: number) {
    if (index === active) return;
    if (viewport.current) viewport.current.scrollTop = 0;
    setHasScrolled(false);
    setActive(index);
  }

  function expand(image: Artwork, title: string) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    setLightbox({ image, title });
    setZoomed(false);
    dialog.showModal();
    dialogViewport.current?.scrollTo(0, 0);
  }

  async function dismiss() {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || dialog.hasAttribute("data-closing")) return;

    dialog.setAttribute("data-closing", "");
    await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
    dialog.close();
    dialog.removeAttribute("data-closing");
  }

  return (
    <div className={styles.platform}>
      <section className={styles.userFlow} aria-labelledby={`${panelId}-flow`}>
        <div className="grid content-start gap-4">
          <h3 id={`${panelId}-flow`} className="case-heading text-h3">User flow</h3>
          <p className="case-copy">To define the core architecture of the Callvick platform, I worked closely with the founder and engineering team to align user needs, product requirements, and technical constraints from day one.</p>
          <p className="case-copy">Rather than over-specifying every edge case upfront, I prioritized a scalable workspace hierarchy—spanning authentication, organizations, and access controls—and mapped the core Knowledge Base flows across documents, topics, and Q&A. This gave the team a pragmatic blueprint to move quickly into prototyping document-heavy workflows.</p>
        </div>
        <div className={styles.diagram}>
          <button type="button" className={styles.diagramButton} onClick={() => expand(userFlow, "User flow")}>
            <span className={styles.expandLabel}>Expand diagram <span aria-hidden="true">↗</span></span>
            <Image src={userFlow.src} alt={userFlow.alt} width={userFlow.width} height={userFlow.height} unoptimized />
          </button>
        </div>
      </section>

      <section className="grid gap-(--stage-gap)" aria-labelledby={`${panelId}-prototyping`}>
        <h3 id={`${panelId}-prototyping`} className="case-heading text-h3">Prototyping</h3>
        <div className="grid gap-(--stage-gap) min-[744px]:grid-cols-3">
          {prototypingHighlights.map(({ title, copy }) => (
            <article key={title} className="case-entry grid gap-2">
              <h4 className="case-heading text-h4">{title}</h4>
              <p className="case-copy">{copy}</p>
            </article>
          ))}
        </div>

        <div className={controls.showcase} aria-label="Callvick platform prototype showcase">
          <ProjectShowcaseControls
            options={PLATFORM_PROTOTYPE_TABS}
            activeIndex={active}
            id={panelId}
            onSelect={select}
            itemName="prototype"
          />
          <div className={styles.stage} role="tabpanel" id={`${panelId}-preview`} aria-labelledby={`${panelId}-${prototype.slug}`}>
            <div className={styles.caption}>
              <p>{prototype.caption}</p>
              <span className={styles.zoomHint}>Click to zoom <span aria-hidden="true">↗</span></span>
            </div>
            <div className={styles.preview} tabIndex={0} role="region" aria-label={`${prototype.label} mockups`} ref={viewport}
              onScroll={(event) => {
                if (event.currentTarget.scrollTop > 1) setHasScrolled(true);
              }}
            >
              <div ref={previewContent} className={styles.previewContent}>
                <div key={prototype.slug} className={styles.prototypeImages}>
                  {prototype.images.map((image) => (
                    <button className={styles.prototypeButton} type="button" key={image.src} onClick={() => expand(image, prototype.label)}>
                      <Image {...image} unoptimized />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.scrollHint} data-visible={canScroll && !hasScrolled} aria-hidden="true">Scroll to explore</div>
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-labelledby={dialogTitle}
        onCancel={(event) => { event.preventDefault(); void dismiss(); }}
        onClick={(event) => { if (event.target === event.currentTarget) void dismiss(); }}
      >
        <div className={styles.lightboxPanel}>
          <div className={styles.lightboxHeader}>
            <h4 id={dialogTitle} className="case-heading text-h4">{lightbox?.title}</h4>
            <div className={styles.lightboxActions}>
              <button type="button" className={styles.lightboxButton} aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
                {zoomed ? "Fit to width" : "Zoom in"}
              </button>
              <button type="button" className={styles.lightboxButton} onClick={() => void dismiss()} autoFocus>Close</button>
            </div>
          </div>
          <div className={styles.lightboxViewport} ref={dialogViewport} tabIndex={0} role="region" aria-label="Expanded image">
            {lightbox && (
              <Image
                src={lightbox.image.src}
                alt={lightbox.image.alt}
                width={lightbox.image.width}
                height={lightbox.image.height}
                unoptimized
                className={styles.lightboxImage}
                data-zoomed={zoomed}
                style={{ "--media-natural-width": `${lightbox.image.displayWidth ?? lightbox.image.width}px` } as CSSProperties}
              />
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
