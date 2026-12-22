import Image from "next/image";
import Link from "next/link";
import styles from "./ProjectCards.module.css";

const projects = [
  {
    id: "stallet",
    href: "/projects/stallet",
    number: "01",
    title: "STALLET",
    description:
      "Modernized the digital presence of Stallet, a Stockholm folk and world music venue. Designed a bold, responsive website with clearer event discovery and streamlined membership and subscription flows.",
    tags: ["B2C", "Music venue  ", "UX/UI design", "Redesign"],
    image: "stallet-card-artwork.png",
  },
  {
    id: "rentouts",
    href: "/projects/rentouts",
    number: "02",
    title: "RENTOUTS",
    description:
      "An intuitive, modern design tailored to the local Sri Lankan market while adhering to global standards. Designed to remove everyday friction from searching, listing, and scheduling apartment tours.",
    tags: ["B2C", "MVP  ", "Design system"],
    image: "rentouts-card-artwork.png",
  },
  {
    id: "callvick",
    href: "/projects/callvick",
    number: "03",
    title: "CALLVICK",
    description:
      "An intuitive and visually appealing sales website and platform for Callvick, an AI-powered chatbot solution tailored to businesses’ knowledge bases. The focus was on usability, scalability, and seamless integration.",
    tags: ["SaaS", "B2B", "Tech product  ", "Sales platform"],
    image: "callvick-card-artwork.png",
  },
] as const;

export function ProjectCards() {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="grid gap-4 px-(--page-padding-inline) pt-6 min-[744px]:gap-0 min-[744px]:pt-10"
    >
      {projects.map((project) => (
        <article key={project.id} className={`${styles.card} ${styles[project.id]}`}>
          <div
            className={styles.backdrop}
            aria-hidden="true"
            style={{ backgroundImage: `url(/images/homepage/${project.image})` }}
          />
          <div className={styles.preview}>
            <Image
              className={styles.image}
              src={`/images/homepage/${project.image}`}
              alt={`${project.title} project artwork`}
              fill
              sizes="140vw"
            />
          </div>

          <div className={styles.details}>
            <h2 id={`project-${project.id}-title`} className={`${styles.title} text-h2`}>
              <span className={styles.number} aria-hidden="true">
                {project.number}
              </span>
              <span className={styles.name}>{project.title}</span>
            </h2>
            <ul aria-label="Project tags" className={styles.tags}>
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-tag text-label">
                  {tag}
                </li>
              ))}
            </ul>
            <p className={`${styles.description} whitespace-pre-line text-body`}>
              {project.description}
            </p>
          </div>
          <Link
            href={project.href}
            className={styles.cardLink}
            aria-labelledby={`project-${project.id}-title`}
          />
        </article>
      ))}
    </section>
  );
}
