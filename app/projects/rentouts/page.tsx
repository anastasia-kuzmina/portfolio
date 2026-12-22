import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "../../../components/Footer";
import { Header } from "../../../components/Header";
import { RentoutsAnimation } from "./RentoutsAnimation";
import { RentoutsSummary } from "./RentoutsSummary";
import { RentoutsStages } from "./RentoutsStages";
import styles from "./RentoutsOverview.module.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-rentouts-inter", display: "swap" });

export const metadata: Metadata = { title: "Rentouts | Portfolio" };

const PREVIOUS_PROJECT = { href: "/projects/stallet", title: "Stallet" };
const NEXT_PROJECT = { href: "/projects/callvick", title: "Callvick" };

const facts = [
  ["Client", "Codewavelabs"],
  ["My role", "Lead UI/UX designer"],
  ["Duration", "2 months"],
  ["Target market", "Sri Lankan rental market, launching initially in Colombo"],
] as const;

const features = [
  "Advanced property search with filters",
  "Detailed, easy-to-scan listing pages",
  "Tenant–owner contact by email or messaging apps after request approval",
  "Streamlined listing and inquiry management",
  "Built-in meeting scheduling",
];

export default function RentoutsPage() {
  return (
    <>
      <Header
        project={{
          category: "Rental property web app",
          year: "2024",
          liveLabel: "Rentouts live",
          liveUrl: "https://rentoutslk.vercel.app/",
        }}
      />
      <main className={`${styles.page} ${inter.variable} mx-auto mt-12 w-full max-w-[1600px] min-[744px]:mt-16`}>
        <section className={styles.overview} aria-labelledby="rentouts-title">
          <h1 id="rentouts-title" className={`${styles.title} text-display-2 uppercase`}>Rentouts</h1>

          <div className={styles.body}>
            <div className={styles.copy}>
              <h2 className="case-section-heading">Project overview</h2>
              <dl className={`${styles.details} case-copy`}>
                {facts.map(([label, value]) => (
                  <div className={styles.detail} key={label}>
                    <dt className="case-meta font-display text-metatext uppercase">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
                <div className={styles.detail}>
                  <dt className="case-meta font-display text-metatext uppercase">GOAL</dt>
                  <dd className={styles.goal}>
                    <p>Simplify rental workflows for tenants and owners, supported by a new visual identity and logotype.</p>
                    <p className="font-bold">Key features:</p>
                    <ul className="case-list list-disc">
                      {features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </dd>
                </div>
                <div className={styles.detail}>
                  <dt className="case-meta font-display text-metatext uppercase">Design approach</dt>
                  <dd>Create a clean, responsive, and scalable interface designed to stand out from existing Sri Lankan rental platforms.</dd>
                </div>
                <div className={styles.detail}>
                  <dt className="case-meta font-display text-metatext uppercase">Outcome</dt>
                  <dd className={styles.outcome}>Delivered a responsive MVP, lightweight design system, and new brand identity tailored to the Sri Lankan rental market while meeting modern UX standards. Close collaboration with the developer resulted in near pixel-perfect implementation and strong client feedback on both the final product and design efficiency.</dd>
                </div>
              </dl>
            </div>
            <RentoutsAnimation />
          </div>
        </section>
        <RentoutsSummary />
        <RentoutsStages />
      </main>
      <Footer variant="project" previousProject={PREVIOUS_PROJECT} nextProject={NEXT_PROJECT} />
    </>
  );
}
