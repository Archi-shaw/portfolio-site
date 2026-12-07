/**
 * Personal details used across the site (hero, contact, footer, metadata).
 * Change a value here and every page picks it up.
 */
export const site = {
  name: "Archi Shaw",
  role: "Full-Stack & AI Developer",
  headline:
    "I build full-stack products and applied AI systems, from multi-tenant SaaS platforms to retrieval and NLP pipelines.",
  description:
    "Portfolio of Archi Shaw, a full-stack and AI developer building multi-tenant SaaS platforms, retrieval systems and NLP applications with Next.js, Django, FastAPI and Python.",
  githubUrl: "https://github.com/Archi-shaw",
  linkedinUrl: "https://www.linkedin.com/in/archi-shaw-279a34277/",
  /** The public email listed on the GitHub profile. */
  email: "archishaw2004@gmail.com",
  twitterHandle: "@ArchiShaw09",
  /**
   * Put a PDF in /public (for example /public/resume.pdf) and set this to
   * "/resume.pdf" to show a Resume button in the hero. null hides it.
   */
  resumeUrl: null as string | null,
} as const;
