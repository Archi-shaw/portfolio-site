import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import type { Project } from "@/app/lib/project";

const base = "inline-flex h-9 items-center gap-2 rounded-lg px-3.5 text-sm font-medium";

/** Links only: smooth colour/shadow changes, focus ring, and a slight press. */
const interactive = `${base} transition-[color,background-color,border-color,box-shadow,scale] duration-200 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0618] motion-safe:active:scale-[0.97]`;

/**
 * GitHub and Live Demo actions. The Live Demo slot is always rendered so the
 * card keeps the same shape whether or not the project is deployed yet.
 */
export default function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
        className={`${interactive} group/gh border border-white/12 text-gray-200 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white`}
      >
        <FaGithub
          aria-hidden
          className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/gh:-rotate-8 motion-safe:group-hover/gh:scale-110"
        />
        GitHub
      </a>

      {project.liveDemoUrl ? (
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${project.title} live demo (opens in a new tab)`}
          className={`${interactive} group/live bg-violet-500 text-white hover:bg-violet-400 hover:shadow-[0_10px_28px_-12px_rgb(139_92_246/0.8)]`}
        >
          Live Demo
          <FiArrowUpRight
            aria-hidden
            className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/live:translate-x-0.5 motion-safe:group-hover/live:-translate-y-0.5"
          />
        </a>
      ) : (
        <span
          aria-disabled="true"
          className={`${base} cursor-default border border-dashed border-white/10 text-gray-500`}
        >
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-gray-600" />
          Deployment coming soon
        </span>
      )}
    </div>
  );
}
