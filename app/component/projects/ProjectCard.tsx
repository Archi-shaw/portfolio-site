import type { CSSProperties } from "react";
import type { Project, ProjectStatus } from "@/app/lib/project";
import ProjectActions from "./ProjectActions";
import ProjectPreview from "./ProjectPreview";

type ProjectCardProps = {
  project: Project;
  /** Position in the list. Exposed as data-index / --index for future entrance animations. */
  index: number;
  className?: string;
  style?: CSSProperties;
};

const statusDot: Record<ProjectStatus, string> = {
  Live: "bg-violet-400",
  Built: "bg-gray-400",
  "In development": "bg-gray-600",
};

export default function ProjectCard({ project, index, className = "", style }: ProjectCardProps) {
  const featured = project.featured === true;
  const headingId = `project-${project.id}-title`;

  return (
    <article
      aria-labelledby={headingId}
      data-project-card
      data-reveal
      data-featured={featured || undefined}
      data-index={index}
      style={{ "--index": index, ...style } as CSSProperties}
      className={`project-card group relative flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3 hover:border-violet-400/35 hover:bg-white/[0.03] ${
        featured
          ? "md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-4"
          : ""
      } ${className}`}
    >
      {featured && (
        <>
          {/* Signature detail: violet light travelling along the border. */}
          <span aria-hidden className="featured-ring featured-ring--intro" />
          <span aria-hidden className="featured-ring featured-ring--hover" />
        </>
      )}

      <ProjectPreview
        project={project}
        preload={index === 0}
        sizes={
          featured
            ? "(min-width: 1280px) 620px, (min-width: 1024px) 54vw, (min-width: 768px) 90vw, 100vw"
            : "(min-width: 1280px) 560px, (min-width: 768px) 46vw, 100vw"
        }
      />

      <div className={`flex flex-1 flex-col px-2 pb-2 pt-5 sm:px-3 ${featured ? "lg:py-4 lg:pr-5" : ""}`}>
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300/80 transition-colors duration-300 group-hover:text-violet-300">
            {project.category}
          </p>
          <p className="flex shrink-0 items-center gap-1.5 text-xs text-gray-400">
            <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${statusDot[project.status]}`} />
            {project.status}
          </p>
        </div>

        <h2
          id={headingId}
          className={`mt-3 font-semibold tracking-tight text-white ${featured ? "text-2xl sm:text-[1.75rem]" : "text-xl"}`}
        >
          {project.title}
        </h2>

        <p className="mt-2.5 max-w-[62ch] text-[0.9375rem] leading-relaxed text-gray-400">
          {project.description}
        </p>

        <ul aria-label={`${project.title} technologies`} className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech, i) => (
            <li
              key={tech}
              style={{ "--i": i } as CSSProperties}
              className="tech-tag rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-xs text-gray-300 transition-colors duration-200 hover:border-violet-400/30 hover:bg-violet-500/[0.08] hover:text-gray-100"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <div className="border-t border-white/[0.06] pt-4">
            <ProjectActions project={project} />
          </div>
        </div>
      </div>
    </article>
  );
}
