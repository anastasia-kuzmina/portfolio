"use client";

import { type CSSProperties, useId, useLayoutEffect, useRef, useState } from "react";
import { CALLVICK_DESIGN_SYSTEM as design } from "./CallvickDesignTokens";
import { CallvickDesignSystemComponents } from "./CallvickDesignSystemComponents";
import { ProjectShowcaseControls, type ShowcaseTheme } from "../ProjectShowcaseControls";
import controls from "../ProjectShowcaseControls.module.css";
import styles from "./CallvickDesignSystem.module.css";

const sections = [
  { slug: "typography", label: "Typography" },
  { slug: "colors", label: "Colors" },
  { slug: "components", label: "Components" },
] as const;

const platformColors = [
  { label: "Brand & Accent", tokens: ["primary", "primary-foreground", "secondary", "secondary-foreground", "accent", "accent-foreground"] },
  { label: "Surfaces & Neutrals", tokens: ["background", "foreground", "card", "card-foreground", "popover", "popover-foreground", "muted", "muted-foreground"] },
  { label: "Borders & Inputs", tokens: ["border", "input", "ring"] },
  { label: "Semantic / Status", tokens: ["destructive", "destructive-foreground"] },
] as const;

const fonts = {
  Raleway: "var(--font-callvick-raleway), sans-serif",
  Inter: "var(--font-callvick-inter), sans-serif",
  Menlo: "Menlo, Monaco, Consolas, monospace",
};

const themeVariables = (themeIndex: 0 | 1) => ({
  ...Object.fromEntries(Object.entries(design.platform).map(([name, values]) => [`--cv-${name}`, values[themeIndex]])),
  "--cv-brand": design.website[0].tokens.ColorPrimary[themeIndex],
  "--cv-brand-hover": design.website[0].tokens.ColorPrimaryHover[themeIndex],
  "--cv-control-radius": design.radii.control,
  "--cv-card-radius": design.radii.card,
  "--cv-shadow": design.effects.platform[0][1],
}) as CSSProperties;

function Typography() {
  return (
    <div className="grid gap-6">
      <div className={`${styles.card} grid gap-2`}>
        <p className={styles.eyebrow}>Typography</p>
        <p><strong>Raleway</strong> <span className={styles.muted}>700, 800</span> · <strong>Inter</strong> <span className={styles.muted}>400, 500, 600, 700</span> · <strong>Menlo</strong> <span className={styles.muted}>400</span></p>
        <p className={styles.muted}>Styles for headings, paragraphs, lists...etc</p>
      </div>
      {design.typography.map(({ group, rows }) => (
        <section key={group} className={styles.card}>
          <h3 className={styles.groupTitle}>{group}</h3>
          {rows.map(([name, font, size, lineHeight, weight, tracking, sample]) => (
            <div className={styles.typeRow} key={name}>
              <p style={{
                fontFamily: fonts[font],
                fontSize: size,
                lineHeight: `${lineHeight}px`,
                fontWeight: weight,
                letterSpacing: `${tracking / 100}em`,
                fontFeatureSettings: font === "Raleway" ? '"liga" 0' : undefined,
                fontStyle: name === "blockquote" ? "italic" : undefined,
              }}>{sample}</p>
              <dl className={styles.specs} aria-label={`${name} specs`}>
                <div><dt className="sr-only">Style</dt><dd>{name}</dd></div>
                <div><dt className="sr-only">Size / line height</dt><dd>{size} / {lineHeight}px</dd></div>
                <div><dt className="sr-only">Weight</dt><dd>{weight}</dd></div>
                <div><dt className="sr-only">Tracking</dt><dd>{tracking}%</dd></div>
              </dl>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

function Swatches({ title, tokens }: { title: string; tokens: [string, string][] }) {
  return (
    <section className="grid gap-3">
      <h4 className={styles.groupTitle}>{title}</h4>
      <dl className={styles.swatches}>
        {tokens.map(([name, hex]) => (
          <div className={styles.swatch} key={name}>
            <div aria-hidden="true" className={styles.swatchColor} style={{ backgroundColor: hex }} />
            <dt>{name}</dt><dd>{hex}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Colors({ mode }: { mode: 0 | 1 }) {
  return (
    <div className="grid gap-8">
      <section className="grid gap-5">
        <h3 className={styles.groupTitle}>Colors for the Callvick platform UI</h3>
        {platformColors.map(({ label, tokens }) => (
          <Swatches key={label} title={label} tokens={tokens.map((token) => [`--${token}`, design.platform[token][mode]])} />
        ))}
      </section>
      <section className="grid gap-5">
        <h3 className={styles.groupTitle}>Brand colors for the website, neutrals for the website.</h3>
        {design.website.map(({ group, tokens }) => (
          <Swatches key={group} title={group} tokens={Object.entries(tokens).map(([name, values]) => [name, values[mode]])} />
        ))}
      </section>
      <section className="grid gap-3">
        <h3 className={styles.groupTitle}>Effects</h3>
        <div className={styles.swatches}>
          {[...design.effects.platform, ...design.effects.website].map(([label, shadow]) => (
            <div key={shadow} className={styles.swatch}>
              <div aria-hidden="true" className={styles.shadow} style={{ boxShadow: shadow }} />
              <p>{label}</p>
              <p className={styles.muted}>{shadow}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function CallvickDesignSystem() {
  const [active, setActive] = useState(0);
  const [theme, setTheme] = useState<ShowcaseTheme>("dark");
  const [hasScrolled, setHasScrolled] = useState(false);
  const [canScroll, setCanScroll] = useState(false);
  const id = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const frame = viewport.current;
    const body = content.current;
    if (!frame || !body) return;

    const measure = () => setCanScroll(frame.scrollHeight > frame.clientHeight + 1);
    const resize = new ResizeObserver(measure);
    resize.observe(frame);
    resize.observe(body);
    measure();
    return () => resize.disconnect();
  }, []);

  function select(index: number) {
    if (index === active) return;
    if (viewport.current) viewport.current.scrollTop = 0;
    setHasScrolled(false);
    setActive(index);
  }

  const section = sections[active];
  const mode = theme === "light" ? 0 : 1;

  return (
    <div className={controls.showcase} aria-label="Callvick design system showcase">
      <ProjectShowcaseControls
        options={sections}
        activeIndex={active}
        id={id}
        theme={theme}
        onSelect={select}
        onThemeChange={setTheme}
        itemName="section"
      />
      <div className={styles.frame} data-theme={theme} style={themeVariables(mode)}>
        <div
          id={`${id}-preview`}
          className={styles.viewport}
          role="tabpanel"
          aria-labelledby={`${id}-${section.slug}`}
          tabIndex={0}
          ref={viewport}
          onScroll={(event) => {
            if (event.currentTarget.scrollTop > 1) setHasScrolled(true);
          }}
        >
          <div ref={content} className={styles.content}>
            <div key={section.slug} className={styles.enter}>
              {section.slug === "typography" && <Typography />}
              {section.slug === "colors" && <Colors mode={mode} />}
              {section.slug === "components" && <CallvickDesignSystemComponents />}
            </div>
          </div>
        </div>
        <div className={styles.hint} data-visible={canScroll && !hasScrolled} aria-hidden="true">Scroll to explore</div>
      </div>
    </div>
  );
}
