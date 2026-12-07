import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowRight, FiFileText } from "react-icons/fi";
import Navbar from "./component/Navbar";
import RevealGroup from "./component/motion/RevealGroup";
import { site } from "./lib/site";
import { skillGroups } from "./lib/skills";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0618]";

const button = `inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors duration-200 ${focusRing}`;

export default function Home() {
  return (
    <main id="main-content" className="bg-[#0B0618] text-white">
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0618] text-white">
        <Navbar />

        <div className="absolute inset-0 bg-grid opacity-20"></div>
        <div className="absolute right-[-120px] md:right-20 top-1/2 -translate-y-1/2
          w-[220px] h-[220px] sm:w-[320px] sm:h-[320px] md:w-[600px] md:h-[600px]
          bg-purple-500/30 blur-[100px] md:blur-[160px] rounded-full">
        </div>
        <div className="relative z-10 max-w-7xl w-full px-6 md:px-10
          grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="pt-24 md:pt-0 text-center md:text-left">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-300/80">
              {site.role}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {site.name}
            </h1>
            <p className="mt-5 max-w-xl mx-auto md:mx-0 text-lg leading-relaxed text-gray-200 sm:text-xl">
              {site.headline}
            </p>
            <p className="mt-4 max-w-xl mx-auto md:mx-0 text-base leading-relaxed text-gray-400">
              Computer Science student working across the stack: TypeScript and React on the
              front end, Django and FastAPI on the back end, and Python for GenAI and NLP.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link href="/projects" className={`${button} group bg-violet-500 text-white hover:bg-violet-400`}>
                View projects
                <FiArrowRight
                  aria-hidden
                  className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/contact"
                className={`${button} border border-white/15 text-gray-200 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white`}
              >
                Get in touch
              </Link>
              {site.resumeUrl && (
                <a
                  href={site.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${button} border border-white/15 text-gray-200 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white`}
                >
                  <FiFileText aria-hidden className="h-4 w-4" />
                  Resume
                </a>
              )}
            </div>

            <ul className="mt-8 flex gap-6 justify-center md:justify-start text-2xl">
              <li>
                <a
                  href={site.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className={`block rounded text-gray-300 transition-all duration-300
                  hover:text-[#0A66C2] hover:scale-125
                  hover:drop-shadow-[0_0_10px_#0A66C2] ${focusRing}`}
                >
                  <FaLinkedin aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={site.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className={`block rounded text-gray-300 transition-all duration-300
                  hover:text-white hover:scale-125
                  hover:drop-shadow-[0_0_12px_white] ${focusRing}`}
                >
                  <FaGithub aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  aria-label={`Email ${site.email}`}
                  className={`block rounded text-gray-300 transition-all duration-300
                  hover:text-yellow-400 hover:scale-125
                  hover:rotate-6
                  hover:drop-shadow-[0_0_12px_#A855F7] ${focusRing}`}
                >
                  <FaEnvelope aria-hidden />
                </a>
              </li>
            </ul>
          </div>
         <div className="relative flex justify-center items-center mb-6 sm:mt-12 md:mt-0 group">

    <div className="absolute
      w-[260px] h-[260px]
      sm:w-[320px] sm:h-[320px]
      md:w-[440px] md:h-[440px]
      rounded-full bg-purple-500/30 blur-3xl
      transition-all duration-500
      group-hover:blur-[120px] group-hover:bg-purple-400/40">
    </div>

    <div className="absolute
      w-[240px] h-[240px]
      sm:w-[300px] sm:h-[300px]
      md:w-[420px] md:h-[420px]
      rounded-full border-[3px] border-purple-400
      shadow-[0_0_20px_#A855F7,0_0_60px_#7B3FF2,0_0_120px_#7B3FF2]
      transition-all duration-500
      group-hover:shadow-[0_0_40px_#C084FC,0_0_120px_#A855F7,0_0_200px_#7B3FF2]">
    </div>

    <div className="absolute
      w-56 sm:w-64 md:w-96
      h-full rounded-full overflow-hidden">
      <div className="absolute top-0 left-[-75%] w-[50%] h-full
        bg-gradient-to-r from-transparent via-white/40 to-transparent
        skew-x-[-20deg]
        group-hover:left-[120%]
        transition-all duration-1000">
      </div>
    </div>

    <Image
      src="/pic.png"
      alt="Illustrated portrait of Archi Shaw"
      width={400}
      height={400}
      priority
     className="relative z-10
    w-56 sm:w-64 md:w-96
    h-auto object-cover rounded-full
    float"
    />

  </div>
        </div>
      </section>

      <section
        aria-labelledby="about-heading"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:px-10 md:py-28"
      >
        <RevealGroup className="grid gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
          <div data-reveal>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-300/80">
              <span aria-hidden className="h-px w-6 bg-violet-400/60" />
              About
            </p>
            <h2 id="about-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Engineering, end to end
            </h2>
          </div>
          <div data-reveal className="space-y-4 text-base leading-relaxed text-gray-300">
            <p>
              My latest project is{" "}
              <Link
                href="/projects"
                className={`rounded text-white underline decoration-violet-400/40 underline-offset-4 hover:decoration-violet-300 ${focusRing}`}
              >
                ResolveX Pro
              </Link>
              , a multi-tenant ticket management platform built with Next.js, Django and
              PostgreSQL, with secure organisation isolation, role-based access control, guarded
              ticket workflows, audit logging and analytics.
            </p>
            <p>
              I contributed to Kharagpur Winter of Code (KWoC), improving features and fixing
              issues across open-source projects, and finished 3rd among 1400+ contributors.
            </p>
            <p>
              Alongside development, I practise competitive programming on LeetCode, Codeforces and
              CodeChef to keep my problem-solving and data-structures skills sharp.
            </p>
          </div>
        </RevealGroup>
      </section>

      <section
        aria-labelledby="skills-heading"
        className="mx-auto max-w-6xl px-5 pb-24 sm:px-6 md:px-10 md:pb-32"
      >
        <RevealGroup>
          <div data-reveal>
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-300/80">
              <span aria-hidden className="h-px w-6 bg-violet-400/60" />
              Skills
            </p>
            <h2 id="skills-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Tools I build with
            </h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                data-reveal
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors duration-300 hover:border-violet-400/30"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-300/80">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill, i) => (
                    <li
                      key={skill}
                      style={{ "--i": i } as CSSProperties}
                      className="tech-tag rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-xs text-gray-300 hover:border-violet-400/30 hover:bg-violet-500/[0.08] hover:text-gray-100"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </RevealGroup>
      </section>
    </main>
  );
}
