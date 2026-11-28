import type { Metadata } from "next";
import { FiArrowUpRight } from "react-icons/fi";
import Navbar from "@/app/component/Navbar";
import RevealGroup from "@/app/component/motion/RevealGroup";
import ProjectCard from "@/app/component/projects/ProjectCard";
import { projects } from "@/app/lib/project";
import "@/app/component/projects/projects-motion.css";

export const metadata: Metadata = {
  title: "Projects | Archi Shaw",
  description:
    "Selected full-stack and AI projects by Archi Shaw, with source code on GitHub.",
};

const GITHUB_PROFILE = "https://github.com/Archi-shaw";

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#0B0618] text-white">
      <Navbar />

      <section
        aria-labelledby="projects-heading"
        className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-6 md:px-10 md:pt-36"
      >
        <RevealGroup>
          <header className="max-w-2xl">
            <p
              data-reveal
              className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-300/80"
            >
              <span aria-hidden className="eyebrow-rule h-px w-6 bg-violet-400/60" />
              Selected work
            </p>
            <h1
              id="projects-heading"
              data-reveal="mask"
              className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
            >
              <span className="reveal-mask-inner">Projects</span>
            </h1>
            <p data-reveal className="mt-4 text-base leading-relaxed text-gray-400 sm:text-lg">
              Full-stack products and AI systems I&apos;ve designed and built, from multi-tenant SaaS
              platforms to retrieval and NLP pipelines.
            </p>
          </header>

          <div data-project-grid className="mt-12 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <p data-reveal className="mt-12 text-sm text-gray-400">
            More experiments and coursework live on{" "}
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-gray-200 underline decoration-violet-400/40 underline-offset-4 transition-colors hover:text-violet-300 hover:decoration-violet-300"
            >
              GitHub
              <FiArrowUpRight aria-hidden className="h-3.5 w-3.5" />
            </a>
            .
          </p>
        </RevealGroup>
      </section>
    </main>
  );
}
