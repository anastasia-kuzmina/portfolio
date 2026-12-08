import styles from "./RentoutsOverview.module.css";

const steps = [
  [
    "Research & planning",
    "Created and refined the sitemap from the client brief and interview, then benchmarked property listings, rental filters, inquiry forms, and user dashboards.",
  ],
  [
    "Low-fi prototyping",
    "Built an interactive low-fi prototype focused on Rentouts’ core MVP features (without paid plans or subscriptions) to validate and approve the UX before visual design.",
  ],
  [
    "Visual Identity",
    "Established a clean, approachable visual direction defining the look and feel before expanding it into UI components.",
  ],
  [
    "Design system",
    "Built a lightweight design system covering typography, a neutral palette, and reusable brand components, using the primary color sparingly for icons and illustrations.",
  ],
  [
    "Collaboration and delivery",
    "Turned the wireframes and design system into responsive high-fidelity layouts across all key screens, pop-ups, and forms.",
  ],
  [
    "High-fi mockups",
    "Partnered closely with the developer during build to ensure near pixel-perfect implementation, delivering a final product aligned with client expectations.",
  ],
] as const;

export function RentoutsSummary() {
  return (
    <section className={styles.section} aria-labelledby="rentouts-summary-title">
      <h2 id="rentouts-summary-title" className="text-h2 min-[744px]:text-h1">
        Design process
      </h2>
      <div
        className={styles.summaryScroller}
        role="region"
        aria-labelledby="rentouts-summary-title"
        tabIndex={0}
      >
        <ol className={styles.summaryList} role="list">
          {steps.map(([title, description], index) => (
            <li className={styles.summaryCard} key={title}>
              <h3 className="text-h4 text-accent-orange">{index + 1}. {title}</h3>
              <p className="text-body">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
