import { ProjectStage } from "../ProjectStage";
import { CallvickFeatureCard } from "./CallvickFeatureCard";
import { CallvickWebsiteShowcase } from "./CallvickWebsiteShowcase";

const cards = [
  {
    icon: "research",
    title: "Research",
    paragraphs: [
      "Conducted a competitive analysis of chatbot platforms to map visual language, strengths, and opportunities to differentiate.",
      "Interviewed the business owner and developers to align on project goals, user needs, and technical constraints.",
    ],
  },
  {
    icon: "wireframes",
    title: "Wireframing & copywriting",
    paragraphs: [
      "Translated research findings and the design brief into website wireframes.",
      "Crafted initial page copy based on client-provided materials and text.",
    ],
  },
  {
    icon: "ui",
    title: "UI",
    paragraphs: [
      "Built a shared design system on shadcn/ui with a custom Callvick color palette to keep the website and platform visually consistent.",
      "Created adaptable color variables for seamless light and dark modes without sacrificing readability.",
      "Designed brand-aligned illustrations and responsive layouts for Home, About, Product, Solutions, and Contact across tablet and mobile.",
    ],
  },
];

export function CallvickWebsite() {
  return (
    <div id="callvick-website">
      <ProjectStage number={1} title="Website" accent="teal">
        <div className="grid gap-(--stage-gap)">
          <div className="grid gap-3 min-[744px]:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,20rem))]">
            {cards.map(({ icon, title, paragraphs }) => (
              <CallvickFeatureCard
                key={icon}
                iconSrc={`/images/callvick/website-${icon}.svg`}
                title={title}
                paragraphs={paragraphs}
                process
              />
            ))}
          </div>
          <CallvickWebsiteShowcase />
        </div>
      </ProjectStage>
    </div>
  );
}
