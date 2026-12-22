import { Fragment } from "react";
import Link from "next/link";
import styles from "./Header.module.css";
import { HeaderWordmark } from "./HeaderWordmark";

type ProjectMetadata = {
  category: string;
  year: string;
  liveLabel: string;
  liveUrl: string;
  accent?: keyof typeof projectDivider;
};

const projectDivider = {
  orange: "bg-accent-orange",
  teal: "bg-accent-teal",
  lime: "bg-accent-lime",
};

const projectRow = "grid w-full grid-cols-3 items-center gap-x-2 text-metatext uppercase";

export function Header({ project }: { project?: ProjectMetadata } = {}) {
  const NameTag = project ? "p" : "h1";

  return (
    <header className={`${styles.header} ${project ? styles.projectHeader : ""} flex flex-col gap-2 font-display`}>
      <NameTag className={`${styles.name} text-display-1 uppercase`}>
        <HeaderWordmark accent={project ? (project.accent ?? "orange") : undefined} />
      </NameTag>

      <nav aria-label="Main" className={`${styles.navigation} ${project ? projectRow : "flex items-center justify-between whitespace-nowrap text-metatext"}`}>
        {project ? (
          <Link
            href="/"
            aria-label="Back to home"
            className="justify-self-start whitespace-nowrap text-left motion-safe:transition-colors motion-safe:duration-200"
          >
            HOME
          </Link>
        ) : (
          <a href="#projects">PROJECTS</a>
        )}
        <Link href="/about" scroll={false} className="text-center">ABOUT</Link>
        <small className="inline-flex justify-end gap-0.5 text-metatext font-black">
          <span>©</span>
          <span>2026</span>
        </small>
      </nav>

      {project && (
        <Fragment key={project.liveUrl}>
          <div
            className={`${styles.divider} h-px w-full ${projectDivider[project.accent ?? "orange"]}`}
            aria-hidden="true"
          />
          <div className={`${projectRow} ${styles.projectMetadata}`}>
            <p className="text-left">{project.category}</p>
            <p className="text-center">{project.year}</p>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-right">
              {project.liveLabel}<span aria-hidden="true">{"\u00a0↗"}</span>
            </a>
          </div>
        </Fragment>
      )}
    </header>
  );
}
