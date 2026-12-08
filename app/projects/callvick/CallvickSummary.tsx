import Image from "next/image";

const groups = [
  [
    {
      icon: "website",
      title: "Website",
      description: "Responsive marketing site designed in both light and dark modes.",
    },
    {
      icon: "platform",
      title: "Platform UI",
      description: "Core desktop workspace architecture, user flows, and Knowledge Base workflows.",
    },
  ],
  [
    {
      icon: "design-system",
      title: "Design system",
      description: <>Selected and customized <strong>shadcn/ui</strong> with a bespoke brand palette and adaptable color variables to unify the website and platform.</>,
    },
    {
      icon: "handoff",
      title: "Independent handoff",
      description: "Delivered a flexible, developer-ready component foundation enabling the team to add future sections—like pricing—and keep building on their own.",
    },
  ],
] as const;

export function CallvickSummary() {
  return (
    <section
      className="mx-auto grid w-full max-w-[1600px] gap-8 pt-project-section-start pb-project-section-end text-off-white"
      aria-labelledby="callvick-summary-title"
    >
      <h2 id="callvick-summary-title" className="case-section-heading">Project summary</h2>
      <div className="grid max-w-[1098px] items-start gap-8 min-[744px]:grid-cols-2">
        {groups.map((group) => (
          <div className="grid gap-8" key={group[0].icon}>
            {group.map(({ icon, title, description }) => (
              <div className="case-entry grid gap-2" key={icon}>
                <Image className="hidden" src={"/images/callvick/summary-" + icon + ".svg"} alt="" width={24} height={24} />
                <div className="grid gap-2">
                  <h3 className="case-heading text-h4">{title}</h3>
                  <p className="case-copy">{description}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
