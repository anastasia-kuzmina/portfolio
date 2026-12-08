import { ProjectStage } from "../ProjectStage";

const outcomes = [
  {
    title: "Clearer path from discovery to tickets",
    body: "Visitors can filter upcoming concerts by date on desktop and mobile, scan ticket availability at a glance, and land on modular event pages that hold up regardless of how much artist material is provided.",
  },
  {
    title: "Self-sufficient system for the venue team",
    body: "Paired a modular Figma UI system—structured with WordPress content management in mind—with reusable social media templates, removing repetitive design work from weekly concert promotion.",
  },
  {
    title: "System-first scaling without losing craft",
    body: "Locking down strong visual and structural rules early made it possible to use AI tools to scale secondary pages quickly while keeping full manual control over typography, responsiveness, and visual polish.",
  },
];

export function StalletOutcome() {
  return (
    <ProjectStage id="stallet-outcome" number={5} title="Project outcome" accent="lime" defaultOpen>
      <p className="max-w-[66ch] text-lg leading-[1.65] text-zinc-300">
        The redesign delivered a cohesive, developer-ready foundation for Stallet—uniting clearer concert discovery with a modular web and social media system the venue team can run independently.
      </p>
      <ol role="list" className="mt-10 grid gap-8 min-[744px]:grid-cols-3">
        {outcomes.map(({ title, body }, index) => (
          <li key={title} className="border-t border-white/10 pt-5">
            <span aria-hidden="true" className="font-display text-xs font-medium text-accent-lime/80">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="case-heading mt-2 text-h4">{title}</h3>
            <p className="case-copy mt-2">{body}</p>
          </li>
        ))}
      </ol>
    </ProjectStage>
  );
}
