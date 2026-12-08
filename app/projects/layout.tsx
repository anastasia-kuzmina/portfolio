import type { ReactNode } from "react";
import "./editorial.css";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <div
      data-project-shell=""
      className="grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr_auto] overflow-clip px-(--page-padding-inline)"
    >
      {children}
    </div>
  );
}
