"use client";

import { useState } from "react";
import footerDesktop from "../../../public/images/Stallet/discovery/Footer/Desktop.png";
import menuDesktop from "../../../public/images/Stallet/discovery/NavOverlay/Desktop.png";
import menuMobile from "../../../public/images/Stallet/discovery/NavOverlay/Mobile.png";
import oldSiteShotsPreview from "../../../public/images/Stallet/discovery/old-site-shots-preview.webp";
import { ProjectStage } from "../ProjectStage";
import { ProjectShowcaseControls } from "../ProjectShowcaseControls";
import controls from "../ProjectShowcaseControls.module.css";
import styles from "./StalletDiscovery.module.css";
import { StalletArtwork, StalletLightbox, type StalletScreenshot as Screenshot } from "./StalletLightbox";

const ID = "stallet-discovery";
const TABS = [
  { slug: "audit", label: "Site audit" },
  { slug: "benchmarks", label: "Benchmarks" },
  { slug: "navigation", label: "New navigation" },
] as const;

const STALLET_DISCOVERY_DATA = {
  summary: [
    {
      title: "Site audit",
      body: 'Audited the legacy site to uncover friction for both visitors and WordPress editors: an overloaded 7-item header, a 10-link "Good to know" dropdown mixing unrelated topics, duplicated footer links, and a visually heavy patterned footer.',
      icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M14 2v6h6l-6-6 M14 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-1 2 3 3",
    },
    {
      title: "Venue benchmarking",
      body: "Analyzed six international music venues—ALICE, Bataclan, BLÅ, Elbphilharmonie, Cosmopolite, and New City Gas—to identify proven patterns for event listings, ticketing hierarchy, rich media embeds, and uncluttered navigation.",
      icon: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16 8l-2.5 5.5L8 16l2.5-5.5L16 8Z",
    },
    {
      title: "Restructured navigation",
      body: "Simplified the top bar down to core entry points (Program, Rent Stallet, language, and More), moved full site navigation into a bold full-screen overlay menu across desktop and mobile, and organized the footer into three clear columns.",
      icon: "M3 9h18M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
    },
  ],
  audit: {
    oldSitemap: {
      label: "Old sitemap",
      caption: "Legacy navigation crammed 10 disparate pages under 'Good to know' and duplicated top-level links in the footer.",
    },
    oldSiteShots: {
      file: "old site shots.png",
      width: 14988,
      height: 9039,
      preview: oldSiteShotsPreview,
      label: "Legacy site screens",
      sizes: "(min-width: 1680px) 735px, (min-width: 1024px) calc(50vw - 100px), (min-width: 744px) calc(100vw - 148px), calc(100vw - 92px)",
      caption: "Fragmented informational templates and a dominant red/black footer competed directly with concert content.",
    },
  },
  venues: [
    {
      name: "Bataclan", city: "Paris",
      images: [
        { file: "bataclan menu overlay.png", width: 1440, height: 774, label: "Overlay menu" },
        { file: "bataclan events.png", width: 633, height: 2305, label: "Lineup page" },
      ],
      whatWorked: "Bold full-screen typographic overlay menu keeps the header uncluttered while giving events and practical info clear hierarchy.",
      applied: "Inspired Stallet's minimal top bar paired with a full-screen cobalt overlay menu for secondary navigation.",
    },
    {
      name: "BLÅ", city: "Oslo",
      images: [
        { file: "bla events.png", width: 1440, height: 7309, label: "Event listings" },
        { file: "bla eventt.png", width: 1440, height: 2572, label: "Event page" },
      ],
      whatWorked: "High-contrast blue identity paired with scannable horizontal concert rows, genre tags, and direct ticket buttons.",
      applied: "Informed Stallet's compact list-view event rows and structured right-hand concert details block.",
    },
    {
      name: "ALICE", city: "Copenhagen",
      images: [{ file: "alice events.png", width: 1440, height: 6138, label: "Event listings" }],
      whatWorked: "Calm editorial grid grouped chronologically by month, letting diverse artist photography stand out without visual noise.",
      applied: "Shaped the rhythm and breathing room of Stallet's grid-view event discovery.",
    },
    {
      name: "Elbphilharmonie", city: "Hamburg",
      images: [{ file: "elbphilarmonie event.png", width: 1741, height: 3045, label: "Event page" }],
      whatWorked: "Crystal-clear evening timeline strip (doors, start, intermission, end) paired with upfront ticket pricing and CTA.",
      applied: "Guided the practical event-time and ticket-action hierarchy on Stallet's event page.",
    },
    {
      name: "Cosmopolite", city: "Oslo",
      images: [{ file: "event cosmopolite.png", width: 1440, height: 5046, label: "Event page" }],
      whatWorked: "Rich artist discovery with embedded Spotify playlists and YouTube videos alongside a tidy metadata sidebar.",
      applied: "Influenced how Stallet supports media embeds within modular WordPress event templates.",
    },
    {
      name: "New City Gas", city: "Montreal",
      images: [{ file: "new city gas menu overlay.png", width: 1440, height: 774, label: "Overlay menu" }],
      whatWorked: "Two-tier full-screen menu pairing large uppercase primary destinations with a compact horizontal utility row, top-right close control, and instant language switch.",
      applied: "Directly shaped the two-level hierarchy of Stallet's full-screen overlay menu—separating primary venue links from secondary utility items alongside a clear language toggle.",
    },
  ],
  navigation: {
    menuDesktop: {
      source: menuDesktop,
      label: "Desktop overlay menu",
      sizes: "(min-width: 1680px) 1050px, (min-width: 744px) calc(70vw - 125px), calc(100vw - 92px)",
    },
    menuMobile: {
      source: menuMobile,
      label: "Mobile overlay menu",
      sizes: "(min-width: 1440px) 375px, (min-width: 744px) calc(30vw - 69px), (min-width: 467px) 375px, calc(100vw - 92px)",
    },
    menuCaption: "The overlay separates primary destinations (Program, Om Stallet, Hyr Stallet, Bli medlem, Bar & Café) from secondary utility links.",
    footerDesktop: {
      source: footerDesktop,
      label: "Restructured footer",
      sizes: "(min-width: 1596px) 1440px, (min-width: 1024px) calc(100vw - 156px), (min-width: 744px) calc(100vw - 148px), calc(100vw - 92px)",
      caption: "The footer groups links under På Stallet, Bra att veta, and Följ oss, with direct map and contact details and cultural partner credits.",
    },
  },
} satisfies {
  summary: { title: string; body: string; icon: string }[];
  audit: { oldSitemap: { label: string; caption: string; image?: Screenshot }; oldSiteShots: Screenshot };
  venues: { name: string; city: string; images: Screenshot[]; whatWorked: string; applied: string }[];
  navigation: { menuDesktop: Screenshot; menuMobile: Screenshot; menuCaption: string; footerDesktop: Screenshot };
};

function ScreenshotCard({ screenshot, onExpand }: { screenshot: Screenshot; onExpand: (image: Screenshot) => void }) {
  return (
    <figure className={styles.screenshot}>
      <div className={styles.label}>{screenshot.label}</div>
      <button type="button" className={styles.artwork} aria-label={`Expand ${screenshot.label}`} onClick={() => onExpand(screenshot)}>
        <StalletArtwork screenshot={screenshot} />
      </button>
      {screenshot.caption && <figcaption className={styles.caption}>{screenshot.caption}</figcaption>}
    </figure>
  );
}

export function StalletDiscovery() {
  const [tabIndex, setTabIndex] = useState(0);
  const [venueIndex, setVenueIndex] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [image, setImage] = useState<Screenshot | null>(null);
  const activeTab = TABS[tabIndex];
  const { audit, venues, navigation, summary } = STALLET_DISCOVERY_DATA;
  const venue = venues[venueIndex];
  const oldSitemap: { label: string; caption: string; image?: Screenshot } = audit.oldSitemap;

  function selectTab(index: number) {
    if (index === tabIndex) return;
    setHasScrolled(false);
    setTabIndex(index);
  }

  function selectVenue(index: number) {
    if (index === venueIndex) return;
    setHasScrolled(false);
    setVenueIndex(index);
  }

  return (
    <div className="mt-16 min-[744px]:mt-20">
      <ProjectStage id={ID} number={1} title="Discovery & information architecture" accent="lime" defaultOpen>
        <div className="grid gap-8 md:grid-cols-3">
          {summary.map(({ title, body, icon }) => (
            <article key={title} className="case-entry grid gap-2">
              <svg aria-hidden="true" className="hidden" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={icon} />
              </svg>
              <div className="grid gap-2">
                <h3 className="case-heading text-h4">{title}</h3>
                <p className="case-copy">{body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={`${controls.showcase} ${styles.showcase}`}>
          <ProjectShowcaseControls options={TABS} activeIndex={tabIndex} id={ID} onSelect={selectTab} itemName="discovery" />
          <div id={`${ID}-preview`} role="tabpanel" aria-labelledby={`${ID}-${activeTab.slug}`} className={styles.stage}>
            <div className={styles.stageBar}>
              {activeTab.slug === "benchmarks" && (
                <div className={styles.venues} role="group" aria-label="Benchmark venues">
                  {venues.map(({ name }, index) => (
                    <button type="button" key={name} className={controls.chip} aria-pressed={index === venueIndex} onClick={() => selectVenue(index)}>{name}</button>
                  ))}
                </div>
              )}
              <span className={styles.expandHint}>Click to expand</span>
            </div>

            {activeTab.slug === "audit" && (
              <div key="audit" className={`${styles.scrollport} ${styles.audit} ${styles.reveal}`} tabIndex={0} role="region" aria-label="Site audit material">
                {oldSitemap.image ? (
                  <ScreenshotCard screenshot={oldSitemap.image} onExpand={setImage} />
                ) : (
                  <article className={styles.screenshot}>
                    <h3 className={styles.label}>{oldSitemap.label}</h3>
                    <div className={styles.sitemap}>
                      <p className={styles.caption}>Schematic based on the audit</p>
                      <ul>
                        <li>Header <span>7 items</span></li>
                        <li>“Good to know” dropdown <span>10 links</span></li>
                        <li>Footer <span>Repeated top-level links</span></li>
                      </ul>
                    </div>
                    <p className={styles.caption}>{oldSitemap.caption}</p>
                  </article>
                )}
                <ScreenshotCard screenshot={audit.oldSiteShots} onExpand={setImage} />
              </div>
            )}

            {activeTab.slug === "benchmarks" && (
              <div key={venue.name} className={`${styles.benchmarkFrame} ${styles.reveal}`}>
                <div className={styles.benchmark} tabIndex={0} role="region" aria-label="Benchmark preview" onScroll={(event) => {
                  if (event.currentTarget.scrollTop > 4) setHasScrolled(true);
                }}>
                  <aside className={styles.insights} aria-label="Benchmark takeaways">
                    <h3 className="case-heading text-h4">{venue.city} ({venue.name})</h3>
                    <div>
                      <h4 className={styles.label}>What worked</h4>
                      <p>{venue.whatWorked}</p>
                    </div>
                    <div className={styles.callout}>
                      <h4 className={styles.label}>Applied to Stallet</h4>
                      <p>{venue.applied}</p>
                    </div>
                  </aside>
                  <div className={styles.benchmarkPane}>
                    <div className={styles.benchmarkScrollport} tabIndex={0} role="region" aria-label={`${venue.name} screenshots`} onScroll={(event) => {
                      if (event.currentTarget.scrollTop > 4) setHasScrolled(true);
                    }}>
                      {venue.images.map((screenshot) => <ScreenshotCard key={screenshot.label} screenshot={screenshot} onExpand={setImage} />)}
                    </div>
                  </div>
                </div>
                <div className={styles.scrollHint} data-dismissed={hasScrolled} aria-hidden="true">Scroll to explore</div>
              </div>
            )}

            {activeTab.slug === "navigation" && (
              <div key="navigation" className={`${styles.scrollport} ${styles.navigation} ${styles.reveal}`} tabIndex={0} role="region" aria-label="New navigation mockups">
                <div className={styles.menuComparison}>
                  <ScreenshotCard screenshot={navigation.menuDesktop} onExpand={setImage} />
                  <ScreenshotCard screenshot={navigation.menuMobile} onExpand={setImage} />
                </div>
                <p className={styles.caption}>{navigation.menuCaption}</p>
                <ScreenshotCard screenshot={navigation.footerDesktop} onExpand={setImage} />
              </div>
            )}
          </div>
          <StalletLightbox screenshot={image} onClose={() => setImage(null)} />
        </div>
      </ProjectStage>
    </div>
  );
}
