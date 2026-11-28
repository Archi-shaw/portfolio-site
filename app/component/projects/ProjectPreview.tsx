import Image from "next/image";
import type { Project } from "@/app/lib/project";

type ProjectPreviewProps = {
  project: Project;
  /** Hint for next/image so it downloads a size that matches the layout. */
  sizes: string;
  /** Load eagerly: use for the first card, which is visible on page load. */
  preload?: boolean;
};

const initialsOf = (title: string) =>
  title.match(/[A-Z]/g)?.slice(0, 2).join("") ?? title.charAt(0).toUpperCase();

const repoPathOf = (githubUrl: string) => githubUrl.replace(/^https?:\/\//, "");

/**
 * The visual area at the top of a project card: the real screenshot when the
 * project has one, otherwise a quiet placeholder in the site's own colours.
 */
export default function ProjectPreview({ project, sizes, preload = false }: ProjectPreviewProps) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.06] bg-[#120A26]">
      {project.image ? (
        // Two layers: .shot-reveal unveils the screenshot on entrance,
        // .shot-img zooms on hover, so the two motions never fight.
        <div className="shot-reveal absolute inset-0">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={sizes}
            preload={preload}
            className="shot-img object-cover object-top"
          />
          <div
            aria-hidden
            className="shot-overlay absolute inset-0 bg-gradient-to-t from-[#0B0618]/45 via-transparent to-transparent"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={`${project.title}: preview image coming soon`}
          className="absolute inset-0 flex flex-col"
        >
          {/* Window bar */}
          <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-white/[0.06] px-3">
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="ml-2 truncate font-mono text-[11px] text-gray-500">
              {repoPathOf(project.githubUrl)}
            </span>
          </div>

          {/* Body */}
          <div className="relative flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
            />
            <span
              aria-hidden
              className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/10 text-lg font-semibold tracking-tight text-violet-200 motion-safe:transition-colors motion-safe:duration-300 group-hover:border-violet-400/60"
            >
              {initialsOf(project.title)}
            </span>
            <span className="relative font-mono text-[11px] uppercase tracking-[0.18em] text-gray-500">
              Screenshot coming soon
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
