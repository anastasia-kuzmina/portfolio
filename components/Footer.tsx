import Link from "next/link";

const footerLink = "inline-flex min-h-11 items-center rounded-sm text-white transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current motion-reduce:transition-none";

type ProjectLink = { href: string; title: string };

function FooterProjectLink({ direction, project }: { direction: "previous" | "next"; project?: ProjectLink }) {
  const previous = direction === "previous";
  const label = previous ? "Previous project" : "Next project";
  const layout = `gap-1.5 whitespace-nowrap ${previous ? "" : "flex-row-reverse"}`;
  const arrowMotion = previous ? "motion-safe:group-hover:-translate-x-1.5" : "motion-safe:group-hover:translate-x-1.5";
  const content = (
    <>
      <span aria-hidden="true" className={`relative -top-px block shrink-0 text-base leading-none motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out ${arrowMotion}`}>
        {previous ? "←" : "→"}
      </span>
      <span className="leading-none">{label}</span>
    </>
  );

  return project ? (
    <Link href={project.href} aria-label={`${label}: ${project.title}`} className={`${footerLink} group ${layout}`}>
      {content}
    </Link>
  ) : (
    <span role="link" aria-disabled="true" className={`inline-flex min-h-11 items-center text-white-40 ${layout}`}>
      {content}
    </span>
  );
}

export function Footer({
  variant = "home",
  previousProject,
  nextProject,
}: {
  variant?: "home" | "project";
  previousProject?: ProjectLink;
  nextProject?: ProjectLink;
} = {}) {
  const gutters = variant === "home" ? "px-(--page-padding-inline)" : "";

  return (
    <footer className={`flex w-full items-center justify-between gap-3 py-10 font-display text-metatext ${gutters}`}>
      <Link href="/" className={`${footerLink} shrink-0`}>ANASTASIA KUZMINA</Link>
      {previousProject || nextProject ? (
        <nav aria-label="Project navigation" className="flex flex-wrap items-center justify-end gap-x-3 text-right uppercase min-[744px]:gap-x-6">
          {previousProject && <FooterProjectLink direction="previous" project={previousProject} />}
          <FooterProjectLink direction="next" project={nextProject} />
        </nav>
      ) : (
        <small className="inline-flex gap-0.5 text-metatext font-black">
          <span>©</span>
          <span>2026</span>
        </small>
      )}
    </footer>
  );
}
