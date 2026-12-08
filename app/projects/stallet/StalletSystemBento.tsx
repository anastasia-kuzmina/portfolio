"use client";

import { LayoutGrid, List } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useId, useState } from "react";
import styles from "./StalletSystem.module.css";

const CORE = [
  ["Cobalt", "#0610C1", "Primary action"],
  ["Deep Navy", "#03085E", "Dark brand surface"],
  ["Soft Lavender", "#E8EBF9", "Card surface"],
  ["Off-White", "#F6F7FC", "Canvas"],
  ["Ink", "#111322", "Body text"],
] as const;

const SEASONS = {
  "Spring / Summer": [["Lime", "#CDFD51"], ["Magenta", "#D51BFF"]],
  "Autumn / Winter": [["Sky Blue", "#6CC6E5"], ["Coral Red", "#EC482A"]],
} as const;
const SEASON_NAMES = ["Spring / Summer", "Autumn / Winter"] as const;

const FILTERS = ["Alla", "Konsert", "Dans", "Fri entré"] as const;
type Filter = (typeof FILTERS)[number];

const VIEWS = [
  { name: "Rutnätsvy", icon: LayoutGrid },
  { name: "Listvy", icon: List },
] as const;
type View = (typeof VIEWS)[number]["name"];

const EVENTS = [
  {
    title: "Lívia Mattos & Band",
    date: "05 NOV",
    weekday: "tors",
    genre: "Konsert",
    admission: "ticket",
    artist: 0,
    description: "Sång, stråkar, gitarr, handpan och slagverk – tre akter med egna uttryck.",
  },
  {
    title: "Ulrika Gunnarsson & Anders Larsson",
    date: "06 NOV",
    weekday: "fre",
    genre: "Dans",
    admission: "free",
    artist: 2,
    description: "SVÄNGIG FOLKMUSIK OCH DANSKVÄLL MED TVÅ AV SCENENS STARKASTE RÖSTER.",
  },
  {
    title: "Clann Mhic Ruairí",
    date: "12 NOV",
    weekday: "tors",
    genre: "Konsert",
    admission: "sold-out",
    artist: 3,
    description: "Storbandsjazz, dans och luciastämning med Smilbandet.",
  },
] as const;
type Event = (typeof EVENTS)[number];

function luminance(hex: string) {
  const values = [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16) / 255)
    .map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
}

function contrast(background: string, foreground: string) {
  const levels = [luminance(background), luminance(foreground)];
  return (Math.max(...levels) + 0.05) / (Math.min(...levels) + 0.05);
}

function Swatch({ name, hex, role, foreground, showRating = true }: {
  name: string;
  hex: string;
  role: string;
  foreground: string;
  showRating?: boolean;
}) {
  const ratio = contrast(hex, foreground);
  const rating = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : null;

  return (
    <li className={styles.swatch} style={{ backgroundColor: hex, color: foreground }}>
      <span className={styles.swatchName}>{name}</span>
      <code>{hex}</code>
      <span>{role}</span>
      {showRating && rating && <span className={styles.rating} title={`WCAG ${rating} for the displayed text · ${ratio.toFixed(2)}:1`}>{rating}</span>}
    </li>
  );
}

function EventDivider({ className, vertical = false }: { className: string; vertical?: boolean }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <line
        x1="1"
        y1="1"
        x2={vertical ? "1" : "100%"}
        y2={vertical ? "100%" : "1"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
    </svg>
  );
}

function EventEntry({ event, view, photo, onAction }: { event: Event; view: View; photo: string; onAction: (message: string) => void }) {
  const { title, date, weekday, genre, admission, description } = event;
  const isList = view === "Listvy";
  const isSoldOut = admission === "sold-out";
  const descriptionId = useId();

  const titleControl = (
    <button type="button" onClick={() => onAction(`${title} · ${date}`)}>{title}</button>
  );
  const eventDate = (
    <span className={styles.eventDate}><strong>{date}</strong><em>({weekday})</em></span>
  );
  const actionControl = admission === "free" ? (
    <span className={styles.freeAdmission}>Fri Entré</span>
  ) : (
    <button type="button" className={styles.eventTicket} disabled={isSoldOut} onClick={() => onAction(`Köp biljett · ${title}`)}>
      Köp biljett
    </button>
  );

  if (isList) {
    return (
      <article className={styles.eventRow}>
        <EventDivider className={styles.eventRowDivider} />
        <div className={styles.eventInfo}>
          {isSoldOut ? (
            <span className={styles.eventListStatus}>Slutsålt</span>
          ) : (
            <span className={styles.eventListGenre}>{genre}</span>
          )}
          {eventDate}
          <h5 className={styles.eventName}>{titleControl}</h5>
        </div>
        <div className={styles.eventListAction}>
          <EventDivider className={styles.eventActionDivider} vertical />
          {actionControl}
        </div>
      </article>
    );
  }

  return (
    <article className={styles.eventCard}>
      <Image
        src={photo}
        alt=""
        fill
        sizes="(min-width: 1680px) 370px, (min-width: 1280px) 24vw, (min-width: 640px) 48vw, 90vw"
        className={styles.eventPhoto}
      />
      <span className={styles.eventCardGenre}>{genre}</span>
      <div className={styles.eventCardContent}>
        {isSoldOut && <div className={styles.eventCardStatus}>Slutsålt</div>}
        <div className={styles.eventCardTitle}>
          <h5 className={styles.eventName}>
            <button type="button" aria-describedby={descriptionId} onClick={() => onAction(`${title} · ${date}`)}>
              <span className={styles.eventCardName}>{title}</span>
            </button>
          </h5>
          <div className={styles.eventCardReveal} aria-hidden="true">
            <div className={styles.eventCardRevealClip}>
              <p id={descriptionId}>{description}</p>
            </div>
          </div>
        </div>
        <div className={styles.eventCardFooter}>
          <EventDivider className={styles.eventCardDivider} />
          {eventDate}
          {actionControl}
        </div>
      </div>
    </article>
  );
}

export function StalletSystemBento({ artists, fontClassName }: { artists: string[]; fontClassName: string }) {
  const [view, setView] = useState<View>("Rutnätsvy");
  const [filter, setFilter] = useState<Filter>("Alla");
  const [action, setAction] = useState("");
  const isGrid = view === "Rutnätsvy";
  const visibleEvents = EVENTS.filter(event =>
    filter === "Alla" || (filter === "Fri entré" ? event.admission === "free" : event.genre === filter)
  );
  const colors = {
    "--stallet-cobalt": CORE[0][1],
    "--stallet-navy": CORE[1][1],
    "--stallet-lavender": CORE[2][1],
    "--stallet-white": CORE[3][1],
    "--stallet-ink": CORE[4][1],
    "--stallet-magenta": SEASONS["Spring / Summer"][1][1],
    "--stallet-autumn-red": SEASONS["Autumn / Winter"][1][1],
    "--stallet-sky-blue": SEASONS["Autumn / Winter"][0][1],
  } as CSSProperties;

  return (
    <section aria-labelledby="stallet-web-system" className={styles.system} style={colors}>
      <h3 id="stallet-web-system" className="text-h3">Web UI system</h3>

      <div className={`${styles.bento} ${fontClassName}`} lang="sv">
        <article className={`${styles.tile} ${styles.colors}`} lang="en">
          <h4>Color system</h4>
          <div>
            <h5 className={styles.metaLabel}>Core brand</h5>
            <ul className={styles.coreSwatches}>
              {CORE.map(([name, hex, role], index) => <Swatch key={name} name={name} hex={hex} role={role} foreground={index === 2 || index === 3 ? CORE[4][1] : CORE[3][1]} />)}
            </ul>
          </div>
          {SEASON_NAMES.map(name => (
            <div key={name}>
              <h5 className={styles.metaLabel}>{name}</h5>
              <ul className={styles.seasonSwatches}>
                {SEASONS[name].map(([name, hex], index) => (
                  <Swatch key={name} name={name} hex={hex} role={index === 0 ? "Highlight" : "Status accent"} foreground={name === "Magenta" || name === "Coral Red" ? "#FFFFFF" : CORE[4][1]} showRating={false} />
                ))}
              </ul>
            </div>
          ))}
        </article>

        <article className={`${styles.tile} ${styles.typography}`}>
          <h4 lang="en">Typography</h4>
          <div className={styles.specimen}>
            <span lang="en" className={styles.metaLabel}>H1 Display</span>
            <p className={styles.displayExample}>Musik för hela världen</p>
          </div>
          <div className={styles.specimen}>
            <span lang="en" className={styles.metaLabel}>H3 Event Card</span>
            <p className={styles.titleExample}>Lívia Mattos &amp; Band</p>
          </div>
          <div className={styles.specimen}>
            <span lang="en" className={styles.metaLabel}>Lead Quote</span>
            <p className={styles.quoteExample}>Ett pulserande möte mellan brasilianska rötter och nyskapande klanger.</p>
          </div>
          <div className={styles.specimen}>
            <span lang="en" className={styles.metaLabel}>Body Metadata</span>
            <p className={styles.metadataExample}><strong>TORSDAG 05 NOV</strong> · kl 19:00 · Stallgatan 7, Stockholm</p>
          </div>
        </article>

        <article id="stallet-event-previews" className={`${styles.tile} ${styles.events}`} aria-labelledby="stallet-program-heading">
          <h4 id="stallet-program-heading" lang="en">Program system</h4>
          <div className={styles.programToolbar}>
            <div className={styles.filters} role="group" aria-label="Filtrera evenemang">
              {FILTERS.map(name => (
                <button key={name} type="button" aria-pressed={filter === name} onClick={() => {
                  setFilter(name);
                  setAction("");
                }}>
                  <span>{name}</span>
                </button>
              ))}
            </div>

            <div className={styles.viewSwitch} role="group" aria-label="Programvy">
              {VIEWS.map(({ name, icon: Icon }) => (
                <button key={name} type="button" aria-pressed={view === name} onClick={() => {
                  setView(name);
                  setAction("");
                }}>
                  <Icon size={24} aria-hidden="true" />
                  {name}
                </button>
              ))}
            </div>
          </div>

          <p className="sr-only" role="status">{visibleEvents.length} evenemang</p>
          {visibleEvents.length > 0 ? (
            <div className={isGrid ? styles.eventGrid : styles.eventList}>
              {isGrid && filter === "Alla" && (
                <p className={styles.eventMonth}>
                  <span className="sr-only">November 2026</span>
                  <span aria-hidden="true">November<br />&apos;26</span>
                </p>
              )}
              {visibleEvents.map(event => (
                <EventEntry key={event.title} event={event} view={view} photo={artists[event.artist]} onAction={setAction} />
              ))}
            </div>
          ) : (
            <div className={styles.programEmpty}>
              <p>Inga evenemang matchar filtret</p>
              <button type="button" onClick={() => {
                setFilter("Alla");
                setAction("");
              }}>
                Återställ filter
              </button>
            </div>
          )}
          <p className={action ? styles.controlFeedback : "sr-only"} role="status">{action}</p>
        </article>
      </div>
    </section>
  );
}
