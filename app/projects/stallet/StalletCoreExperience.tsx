"use client";

import { ArrowDown, Maximize2 } from "lucide-react";
import { useState, type ReactNode } from "react";
import { ProjectStage } from "../ProjectStage";
import { StalletArtwork, StalletLightbox, type StalletScreenshot } from "./StalletLightbox";

const basePath = "/images/Stallet/core/";

const screens = {
  calendar: {
    basePath,
    file: "program-calendar-desktop.jpg",
    label: "Desktop · Date-picker popover over the program view",
    width: 2880,
    height: 2088,
  },
  program: {
    basePath,
    file: "program-mobile.jpg",
    label: "Mobile · Program feed",
    width: 780,
    height: 1688,
  },
  filters: {
    basePath,
    file: "program-filters-mobile.jpg",
    label: "Mobile · Expandable filter sheet",
    width: 780,
    height: 1688,
  },
  desktopEvent: {
    basePath,
    file: "event-page-desktop.jpg",
    label: "Event detail page · Desktop layout",
    width: 2880,
    height: 10210,
  },
  mobileEvent: {
    basePath,
    file: "event-page-mobile.jpg",
    label: "Event detail page · Responsive mobile layout",
    width: 780,
    height: 11497,
  },
} satisfies Record<string, StalletScreenshot>;

const filteringPoints = [
  ["Calendar-led discovery", "Opening the date picker highlights active concert dates directly in the grid, helping visitors jump straight to available evenings."],
  ["Uncluttered mobile controls", "On smaller viewports, date selection and category filters collapse into an expandable sheet so the concert feed stays front and center."],
  ["Fast ticket access", "Key decision cues—date, status, and Köp biljett—stay scannable in a single column without forcing extra navigation steps."],
] as const;

const eventPoints = [
  ["Clear booking hierarchy", "Hero imagery, event title, date, entry type, and the primary ticket CTA sit above the fold on both desktop and mobile."],
  ["Content-proof modularity", "Descriptions, band credits, and media blocks stack independently so pages stay balanced even when optional fields are left blank in WordPress."],
  ["Practical venue block", "Door times, address, and accessibility notes live in a predictable section, answering common pre-visit questions without cluttering the editorial story."],
] as const;

const chapterGrid = "grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12";
const viewerHeight = "h-[520px] lg:h-[580px]";
const artwork = "[&_img]:block [&_img]:h-auto [&_img]:w-full";
const focusRing = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-lime";
const captionStyle = "text-xs text-(--case-meta)";

function ChapterCopy({ id, title, points, children, className }: {
  id: string;
  title: string;
  points: readonly (readonly [string, string])[];
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-w-0 lg:col-span-4 ${className ?? ""}`}>
      <h3 id={id} className="case-heading text-h3">{title}</h3>
      <p className="case-copy mt-4">{children}</p>
      <ul className="case-copy case-list list-disc">
        {points.map(([label, copy]) => (
          <li key={label}><strong>{label}:</strong> {copy}</li>
        ))}
      </ul>
    </div>
  );
}

function ExpandButton({ label, onClick, className = "" }: {
  label: string;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-haspopup="dialog"
      onClick={onClick}
      className={`grid size-8 shrink-0 cursor-zoom-in place-items-center rounded text-white/65 hover:text-white motion-safe:transition-colors ${focusRing} ${className}`}
    >
      <Maximize2 size={15} aria-hidden="true" />
    </button>
  );
}

function EventViewport({ screenshot, mobile = false }: {
  screenshot: StalletScreenshot;
  mobile?: boolean;
}) {
  return (
    <div
      role="region"
      aria-label={mobile ? "Scrollable mobile event page" : "Scrollable desktop event page"}
      tabIndex={0}
      className={`h-full min-h-0 overflow-y-auto overscroll-contain bg-(--case-paper) [scrollbar-color:#71717a_#f4f4f5] [scrollbar-width:thin] ${focusRing} ${artwork}`}
    >
      <StalletArtwork screenshot={screenshot} />
    </div>
  );
}

export function StalletCoreExperience() {
  const [selected, setSelected] = useState<StalletScreenshot | null>(null);
  const openCalendar = () => setSelected(screens.calendar);

  return (
    <ProjectStage id="stallet-core-experience" number={3} title="Core experience: Event discovery" accent="lime" defaultOpen>
      <p className="case-copy">
        With the visual system in place, I focused on the two flows that drive ticket sales: narrowing down upcoming concerts by date across desktop and mobile, and giving every event a clear, flexible detail page.
      </p>

      <section aria-labelledby="stallet-date-first" className={`mt-12 min-[744px]:mt-16 ${chapterGrid}`}>
        <ChapterCopy id="stallet-date-first" title="Date-first filtering & mobile flow" points={filteringPoints}>
          Visitors rarely browse a live music schedule abstractly—they check what is playing tonight, this Friday, or next weekend. I centered program discovery around a scannable date picker and quick category filters, then adapted the same controls into a thumb-friendly sheet for mobile visitors checking concerts on the go.
        </ChapterCopy>

        <div className="min-w-0 space-y-6 lg:col-span-8">
          <figure>
            <div className="case-media">
              <button
                type="button"
                aria-label="Open desktop program calendar in lightbox"
                aria-haspopup="dialog"
                onClick={openCalendar}
                className={`relative block w-full cursor-zoom-in focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:border-2 focus-visible:after:border-accent-lime ${artwork}`}
              >
                <StalletArtwork screenshot={screens.calendar} />
              </button>
            </div>
            <figcaption className="mt-2 flex items-center justify-between gap-2">
              <span className={captionStyle}>{screens.calendar.label}</span>
              <span className="sr-only" aria-hidden="true">stallet.st/program</span>
              <ExpandButton label="Expand desktop program calendar" onClick={openCalendar} />
            </figcaption>
          </figure>

          <figure>
            <div className="grid grid-cols-2 items-start gap-4 sm:gap-6">
              {[screens.program, screens.filters].map((screen) => (
                <button
                  key={screen.file}
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelected(screen)}
                  className={`case-media case-media-mobile cursor-zoom-in hover:border-white/30 motion-safe:transition-colors ${focusRing}`}
                >
                  <span className={`block ${artwork}`}>
                    <StalletArtwork screenshot={screen} />
                  </span>
                </button>
              ))}
            </div>
            <figcaption className={`mt-2.5 ${captionStyle}`}>Mobile · Program feed &amp; expandable filter sheet</figcaption>
          </figure>
        </div>
      </section>

      <hr className="my-(--case-section-space) border-(--case-rule)" />

      <section aria-labelledby="stallet-flexible-events" className={chapterGrid}>
        <ChapterCopy id="stallet-flexible-events" title="Flexible event detail pages" points={eventPoints} className="lg:col-start-9 lg:row-start-1">
          Artist materials vary widely from show to show—one concert may come with a single paragraph and promo photo, while another includes full musician lineups, press quotes, and audio embeds. The event page locks core booking details at the top while keeping the content area modular underneath.
        </ChapterCopy>

        <figure className="min-w-0 lg:col-span-8 lg:col-start-1 lg:row-start-1">
          <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-12">
            <div className={`case-media relative sm:col-span-8 ${viewerHeight}`}>
              <EventViewport screenshot={screens.desktopEvent} />
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-black/20 to-transparent" />
              <ExpandButton
                label="Open desktop event page in lightbox"
                onClick={() => setSelected(screens.desktopEvent)}
                className="absolute top-2 right-2 bg-(--case-mat)"
              />
            </div>

            <div className={`case-media case-media-mobile relative sm:col-span-4 ${viewerHeight}`}>
              <EventViewport screenshot={screens.mobileEvent} mobile />
              <ExpandButton
                label="Open mobile event page in lightbox"
                onClick={() => setSelected(screens.mobileEvent)}
                className="absolute top-2 right-2 bg-(--case-mat)"
              />
            </div>
          </div>
          <figcaption className={`mt-2.5 flex flex-wrap items-center justify-between gap-2 ${captionStyle}`}>
            <span>Event detail page · Scrollable desktop view &amp; responsive mobile layout</span>
            <span className="inline-flex items-center gap-1">
              Scroll <ArrowDown size={12} aria-hidden="true" />
            </span>
            <span className="sr-only" aria-hidden="true">stallet.st/program/event</span>
          </figcaption>
        </figure>
      </section>

      <StalletLightbox screenshot={selected} onClose={() => setSelected(null)} />
    </ProjectStage>
  );
}
