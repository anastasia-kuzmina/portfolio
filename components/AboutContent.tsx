import Image from "next/image";
import styles from "./About.module.css";

const experience = [
  {
    title: "Freelance UX/UI Designer",
    dates: "Oct 2021 – Present",
    description:
      "Designed end-to-end web interfaces and digital products balancing user usability with business goals. Delivered UX/UI for a rental property web app, a website and interface for an AI-driven customer support platform, and custom websites for growing businesses. Integrated AI tools into discovery, wireframing, and prototyping workflows to iterate faster while maintaining high visual craft.",
  },
  {
    title: "Personal Assistant — City of Helsinki",
    dates: "Sep 2021 – Feb 2025",
    description:
      "Supported individuals with disabilities in daily life, strengthening my practical empathy, clear communication, and firsthand understanding of accessibility.",
  },
  {
    title: "Visual Designer —\nWe Encourage Oy, Finland",
    dates: "Oct 2020 – Oct 2021",
    description:
      "Refreshed the startup's visual identity and evolved its brand guidelines while preserving its core character. Partnered directly with the team to produce cohesive social media and marketing visuals.",
  },
  {
    title: "Career Transition & Design Education",
    dates: "Apr 2017 – Oct 2020",
    description:
      "Relocated to Finland, completed language integration, and retrained in graphic, visual, and service design.",
  },
  {
    title: "Marketing Manager — Finansinvest Ltd, Russia",
    dates: "Feb 2014 – Apr 2017",
    description:
      "Planned and executed online and offline acquisition campaigns for a nationwide lending company. Owned marketing budgets and drove measurable growth in client acquisition and web service users.",
  },
  {
    title: "Junior Accountant & Finance Consultant",
    dates: "2010 – 2014",
    description:
      "Built analytical discipline, financial literacy, and comfort working with complex structured data.",
  },
];

export function AboutContent() {
  return (
    <>
      <h1 id="about-title" className={styles.masthead}>
        <span className={styles.mastheadLeft}>
          LESS FRICTION.<br />
          UI/UX &amp; VISUA<span className={styles.mastheadFinalLetter}>L</span>
        </span>
        <Image
          className={styles.portrait}
          src="/images/about/portrait.png"
          alt="Anastasia Kuzmina"
          width={90}
          height={120}
        />
        <span className={styles.mastheadRight}>
          MORE CRAFT.<br />
          DESIGN THAT
        </span>
        <span className={styles.mastheadBottom}>ACTUALLY MAKES SENSE.</span>
      </h1>

      <div className={styles.content}>
        <section aria-labelledby="about-intro" className={styles.intro}>
          <h2 id="about-intro" className={styles.label}>about:</h2>
          <p className={styles.introduction}>
            My background in finance and marketing helps me connect design decisions with business needs and make sense of complex information. My experience supporting people with disabilities has also shaped my approach to accessibility.
          </p>
        </section>

        <ol aria-label="Experience" className={styles.experience}>
          {experience.map(({ title, dates, description }) => (
            <li key={title} className={styles.role}>
              <div className={styles.roleInfo}>
                <h2 className={styles.roleTitle}>{title}</h2>
                <p className={styles.dates}>{dates}</p>
              </div>
              <p className={styles.roleDescription}>{description}</p>
            </li>
          ))}
        </ol>

        <section aria-labelledby="about-tools" className={styles.note}>
          <h2 id="about-tools" className={styles.label}>tools:</h2>
          <p>Figma is my primary design tool. I also have basic skills in After Effects, Photoshop, and Canva.</p>
        </section>

        <section aria-labelledby="about-colophon" className={styles.note}>
          <h2 id="about-colophon" className={styles.label}>colophon:</h2>
          <p>This portfolio was designed in Figma, scaffolded with AI using Next.js and Tailwind CSS, and manually refined for hierarchy, responsiveness, and details.</p>
        </section>

        <section aria-labelledby="about-contact" className={styles.contact}>
          <h2 id="about-contact" className={styles.label}>contact:</h2>
          <ul className={styles.contactNames}>
            <li>
              <a className={styles.email} href="mailto:kuzmina.fav@gmail.com">
                kuzmina.fav@gmail.com
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/anastasia-kuzmina-2359101a4/" target="_blank" rel="noopener noreferrer">
                LINKEDIN
              </a>
            </li>
            <li className={styles.instagram}>
              <a href="https://www.instagram.com/ibnanastas/" target="_blank" rel="noopener noreferrer">
                INSTAGRAM
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
