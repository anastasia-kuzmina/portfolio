import { CallvickFeatureCard } from "./CallvickFeatureCard";

const outcomes = [
  {
    icon: "summary-website",
    title: "Modular, future-proof website",
    body: "Designed a responsive light- and dark-mode site tailored to IT and customer-service decision-makers evaluating AI documentation tools. Because the pricing strategy was still evolving, I structured the layouts around modular sections so pricing could be added later without rework.",
  },
  {
    icon: "summary-design-system",
    title: "Independent shadcn/ui handoff",
    body: "Adapted and customized shadcn/ui into a shared design system unifying the website and desktop platform. Paired with core user flows and key workspace prototypes, the developer-ready foundation enabled the internal team to keep expanding pages and features independently.",
  },
  {
    icon: "summary-platform",
    title: "Balancing architecture & UI craft",
    body: "Navigated shifting early-stage business requirements by pairing high-level workspace architecture with granular interface details—including third-party integration components such as Zendesk—keeping design tightly aligned with engineering priorities.",
  },
];

export function CallvickOutcomes() {
  return (
    <section id="callvick-outcomes" className="border-t border-(--case-rule) py-(--case-section-space)" aria-labelledby="callvick-outcomes-title">
      <h2
        id="callvick-outcomes-title"
        className="case-section-heading mb-8"
      >
        4. Project outcomes
      </h2>
      <div className="grid gap-8 min-[744px]:grid-cols-3">
        {outcomes.map(({ icon, title, body }) => (
          <CallvickFeatureCard
            key={title}
            iconSrc={`/images/callvick/${icon}.svg`}
            title={title}
            paragraphs={[body]}
          />
        ))}
      </div>
    </section>
  );
}
