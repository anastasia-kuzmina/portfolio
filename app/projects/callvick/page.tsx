import type { Metadata } from "next";
import { Inter, Raleway } from "next/font/google";
import { Footer } from "../../../components/Footer";
import { Header } from "../../../components/Header";
import { ProjectStage } from "../ProjectStage";
import { CallvickDesignSystem } from "./CallvickDesignSystem";
import { CallvickClouds } from "./CallvickClouds";
import { CallvickOutcomes } from "./CallvickOutcomes";
import { CallvickPlatform } from "./CallvickPlatform";
import { CallvickSummary } from "./CallvickSummary";
import { CallvickWebsite } from "./CallvickWebsite";
import styles from "./CallvickOverview.module.css";

const inter = Inter({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-callvick-inter", preload: false });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-callvick-raleway", preload: false });

export const metadata: Metadata = { title: "Callvick | Portfolio" };

const PREVIOUS_PROJECT = { href: "/projects/rentouts", title: "Rentouts" };

const facts = [
  ["Client", "Abitech"],
  ["My role", "Lead UI/UX Designer"],
  ["Duration", "4 months"],
  ["Goal", "Create a clear, intuitive experience for Callvick, an AI-powered chatbot that uses business knowledge bases to answer questions."],
  ["Scope", "Initial marketing website and core product interface, before the company’s later rebrand."],
  ["Key deliverables", "A customized shadcn/ui design system with light and dark themes, a responsive marketing website, platform user flows, and desktop prototypes for core workspace workflows."],
] as const;

export default function CallvickPage() {
  return (
    <>
      <Header
        project={{
          category: "website and platform",
          year: "2024",
          liveLabel: "callvick.com",
          liveUrl: "https://callvick.com/",
          accent: "teal",
        }}
      />
      <main className="mt-12 min-h-svh min-[744px]:mt-16">
        <section
          className="-mx-(--page-padding-inline) overflow-x-clip overflow-y-visible px-(--page-padding-inline) pb-project-section-end text-off-white"
          aria-labelledby="callvick-title"
        >
          <div className="mx-auto w-full max-w-[1600px]">
            <h1 id="callvick-title" className={styles.title + " text-display-2 uppercase"}>Callvick</h1>
            <div className={styles.hero}>
              <div className="grid min-w-0 content-start gap-6">
                <h2 className="case-section-heading">Project overview</h2>
                <dl className="grid gap-4 case-copy">
                  {facts.map(([label, value]) => (
                    <div className="grid gap-1" key={label}>
                      <dt className="case-meta font-display text-metatext uppercase">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <CallvickClouds />
            </div>
          </div>
        </section>
        <CallvickSummary />
        <section
          aria-label="Stages"
          className="mx-auto w-full max-w-[1600px] pt-project-section-start text-off-white"
        >
          <CallvickWebsite />
          <div id="callvick-design-system" className={`${inter.variable} ${raleway.variable}`}>
            <ProjectStage number={2} title="Design system" accent="teal">
              <CallvickDesignSystem />
            </ProjectStage>
          </div>
          <div id="callvick-platform">
            <ProjectStage number={3} title="Callvick platform" accent="teal">
              <CallvickPlatform />
            </ProjectStage>
          </div>
          <CallvickOutcomes />
        </section>
      </main>
      <Footer variant="project" previousProject={PREVIOUS_PROJECT} />
    </>
  );
}
