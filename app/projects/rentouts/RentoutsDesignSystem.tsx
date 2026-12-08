import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./RentoutsDesignSystem.module.css";

const backgroundDescription = "Colors used for backgrounds, text, dividers, etc.";
const palettes = [
  {
    title: "Shades",
    description: backgroundDescription,
    swatches: [
      ["Shade 01", "#ffffff"],
      ["Shade 02", "#222222"],
      ["Shade 02/5%", "#2222220d"],
      ["Shade 02/30%", "#2222224d"],
    ],
  },
  {
    title: "Neutrals",
    description: backgroundDescription,
    swatches: [
      ["Neutral 01", "#f7f7f7"],
      ["Neutral 02", "#ebebeb"],
      ["Neutral 03", "#dddddd"],
      ["Neutral 04", "#d3d3d3"],
      ["Neutral 05", "#c2c2c2"],
      ["Neutral 06", "#b0b0b0"],
      ["Neutral 07", "#717171"],
      ["Neutral 08", "#5e5e5e"],
    ],
  },
  {
    title: "Primary",
    description: "Colors used for logos, branding, icons",
    swatches: [["Primary", "#de225c"]],
  },
  {
    title: "Primary CTA",
    description: "Colors used for different primary button states",
    swatches: [
      ["Secondary 01", "#b21143"],
      ["Secondary 02", "#de225c"],
      ["Secondary 03", "#f3406e"],
    ],
  },
  {
    title: "Error",
    description: "Colors used for background and text of errors",
    swatches: [
      ["Error 01", "#fef8f6"],
      ["Error 02", "#c13515"],
    ],
  },
  {
    title: "Accent",
    description: "Colors used for icons, and special matters",
    swatches: [
      ["Accent 01", "#fadae4"],
      ["Accent 02", "#d4134f"],
      ["Accent 03", "#058c84"],
    ],
  },
] as const;

const headingSamples = [
  { label: "H1  Inter Bold", size: 48, weight: 700 },
  { label: "H2  Inter Bold", size: 40, weight: 700 },
  { label: "H3  Inter Semi Bold", size: 28, weight: 600 },
  { label: "H4 Inter Semi Bold", size: 24, weight: 600 },
  { label: "H5  Inter Semi Bold", size: 20, weight: 600 },
];

const bodySamples = [
  { label: "Body / L", size: 18, lineHeight: 150, weights: "Regular, Medium, Semibold" },
  { label: "Body / M", size: 16, lineHeight: 150, weights: "Regular, Medium, Semibold, Link" },
  { label: "Body / S", size: 14, lineHeight: 140, weights: "Regular, Semibold, Link" },
  { label: "Caption", size: 12, lineHeight: 130, weights: "Regular, Semibold, Link (Semibold)" },
  { label: "Micro", size: 10, lineHeight: 120, weights: "Semibold" },
];

const grids = [
  { label: "Desktop 1440 px", columns: 12, width: 638, margin: 36, gap: 9 },
  { label: "Tablet landscape 1024 px", columns: 12, width: 453, margin: 35, gap: 9 },
  { label: "Tablet poertrait 768 px", columns: 8, width: 340, margin: 35, gap: 9 },
  { label: "Mobile 375 px", columns: 4, width: 166, margin: 11, gap: 5 },
];

function ColorPalette() {
  return (
    <div className={styles.colors}>
      <h3 className={styles.heading}>Colors</h3>
      <div className={styles.palette}>
        {palettes.map(({ title, description, swatches }) => (
          <div className={styles.colorGroup} key={title}>
            <div>
              <h4 className="text-h5">{title}</h4>
              <p>{description}</p>
            </div>
            <ul className={styles.swatchList}>
              {swatches.map(([label, color]) => (
                <li key={label}>
                  <span className={styles.swatch} style={{ backgroundColor: color }} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function TypeSamples() {
  return (
    <div className={styles.typography}>
      <section>
        <h3 className={styles.heading}>Typography - headings</h3>
        <ul className={styles.typeSamples}>
          {headingSamples.map(({ label, size, weight }) => (
            <li key={label}>
              <p className={styles.sample} style={{ fontSize: size, fontWeight: weight }}>{label}</p>
              <p className={styles.typeDetails}>
                <span>Font size: {size}px</span>
                <span>Line height: 120%</span>
                <span>Letter spacing: 0%</span>
              </p>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className={styles.heading}>Typography - body</h3>
        <ul className={styles.typeSamples}>
          {bodySamples.map(({ label, size, lineHeight, weights }) => (
            <li key={label}>
              <p className={styles.sample} style={{ fontSize: size }}>{label}</p>
              <p className={styles.typeDetails}>
                <span>Font size: {size}px</span>
                <span>Line height: {lineHeight}%</span>
                <span>Letter spacing: 0%</span>
                <span>Weights: {weights}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function GridExamples() {
  return (
    <div className={styles.grids}>
      <h3 className={styles.heading}>Grid system</h3>
      <div className={styles.gridList}>
        {grids.map(({ label, columns, width, margin, gap }) => (
          <figure key={label}>
            <figcaption>{label}</figcaption>
            <div
              className={styles.gridExample}
              style={{
                "--grid-width": width + "px",
                "--grid-margin": (margin / width) * 100 + "%",
                "--grid-inset": margin + "px",
                "--grid-gap": (gap / width) * 100 + "%",
                "--grid-columns": columns,
              } as CSSProperties}
              aria-hidden="true"
            >
              {Array.from({ length: columns }, (_, index) => <span key={index} />)}
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function RentoutsDesignSystem() {
  return (
    <div className={styles.designSystem}>
      <div className={styles.foundations}>
        <ColorPalette />
        <TypeSamples />
        <GridExamples />
      </div>
      <div className={styles.components}>
        <h3 className={styles.heading}>Components</h3>
        <Image
          className={styles.componentImage}
          src="/images/rentouts/stages/component-library.png"
          alt="Rentouts design system component library"
          width={4071}
          height={1929}
          unoptimized
        />
      </div>
    </div>
  );
}
