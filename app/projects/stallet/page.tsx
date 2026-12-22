import type { Metadata } from "next";
import { Footer } from "../../../components/Footer";
import { Header } from "../../../components/Header";
import { StalletCoreExperience } from "./StalletCoreExperience";
import { StalletDiscovery } from "./StalletDiscovery";
import { StalletOutcome } from "./StalletOutcome";
import { StalletScaling } from "./StalletScaling";
import { StalletSystem } from "./StalletSystem";
import { StalletTimeline } from "./StalletTimeline";
import { StalletWalkthrough } from "./StalletWalkthrough";

export const metadata: Metadata = { title: "Stallet | Portfolio" };

const NEXT_PROJECT = { href: "/projects/rentouts", title: "Rentouts" };

const facts = [
  ["Client", "We Love Management"],
  ["My role", "Lead UI/UX Designer"],
  ["Duration", "5 months"],
  ["Goal", "Redesign the website for Stallet, a Swedish folk music venue, so different audiences can easily search and filter diverse events while keeping WordPress content management simple."],
  ["Scope", "Music-venue benchmarking, WordPress website redesign, and scalable social media assets extending existing brand guidelines."],
  ["Key deliverables", "Venue benchmark insights, a scalable design system, responsive WordPress layouts structured for diverse event formats, and reusable social media templates."],
] as const;

export default function StalletPage() {
  return (
    <>
      <Header
        project={{
          category: "MUSIC venue website",
          year: "2026",
          liveLabel: "Stallet.live",
          liveUrl: "https://stallet.live/",
          accent: "lime",
        }}
      />
      <main className="mx-auto mt-12 w-full max-w-(--container-project) text-off-white min-[744px]:mt-16">
        <h1 className="font-display text-display-2 uppercase [font-size:clamp(2.25rem,8vw,var(--text-display-2))]">Stallet</h1>
        <section
          aria-labelledby="stallet-overview"
          className="mt-8 grid items-start gap-8 min-[744px]:grid-cols-[minmax(0,645fr)_minmax(0,715fr)] min-[744px]:gap-0"
        >
          <div className="grid gap-6 min-[744px]:pr-6">
            <h2 id="stallet-overview" className="case-section-heading">Project overview</h2>
            <dl className="grid max-w-[527px] gap-4 case-copy">
              {facts.map(([label, copy]) => (
                <div key={label} className="grid gap-1">
                  <dt className="case-meta font-display text-metatext uppercase">{label}</dt>
                  <dd>{copy}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0 min-[744px]:pt-[clamp(32px,6.57vw,94.55px)]">
            <StalletWalkthrough />
          </div>
        </section>
        <StalletTimeline />
        <StalletDiscovery />
        <StalletSystem />
        <StalletCoreExperience />
        <StalletScaling />
        <StalletOutcome />
      </main>
      <Footer variant="project" nextProject={NEXT_PROJECT} />
    </>
  );
}
