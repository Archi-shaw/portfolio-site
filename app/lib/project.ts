/**
 * Single source of truth for the Projects page.
 *
 * Everything shown on a project card comes from this file. To publish a
 * deployment later, set `liveDemoUrl` to the real URL (and `status` to
 * "Live" if you like): the card switches from "Deployment coming soon"
 * to a working Live Demo link without any markup changes.
 */

export type ProjectStatus = "Live" | "Built" | "In development";

export type ProjectImage = {
  /** Path inside /public. */
  src: string;
  /** Describes what the screenshot shows, for screen readers. */
  alt: string;
};

export type Project = {
  id: string;
  title: string;
  category: string;
  /** One or two sentences. Keep it short so cards stay compact. */
  description: string;
  /** A real screenshot of the project, or null to show the placeholder preview. */
  image: ProjectImage | null;
  technologies: string[];
  githubUrl: string;
  /** Only a real deployment URL, never a placeholder. null = not deployed yet. */
  liveDemoUrl: string | null;
  status: ProjectStatus;
  /** A featured project spans the full row on wider screens. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "resolvex",
    title: "ResolveX Pro",
    category: "Full Stack · SaaS",
    description:
      "A multi-tenant ticket management platform with server-enforced organisation isolation, role-based access control, guarded ticket workflows, invitations, notifications, an append-only audit log and analytics.",
    image: {
      src: "/projects/resolvex.jpg",
      alt: "ResolveX Pro admin dashboard showing ticket totals, a ticket volume chart and tickets grouped by status and priority",
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Django",
      "Django Ninja",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    githubUrl: "https://github.com/Archi-shaw/ResolveX",
    liveDemoUrl: null,
    status: "Built",
    featured: true,
  },
  {
    id: "gita-emotion-recommender",
    title: "GitaEmotionRecommender",
    category: "AI · NLP",
    description:
      "Semantic search over the Bhagavad Gita: a question is embedded with Sentence-Transformers and matched to the closest verses by cosine similarity, in a Streamlit app. Emotion-aware recommendations are in progress.",
    image: null,
    technologies: [
      "Python",
      "Sentence-Transformers",
      "scikit-learn",
      "pandas",
      "NumPy",
      "Streamlit",
    ],
    githubUrl: "https://github.com/Archi-shaw/GitaEmotionRecommender",
    liveDemoUrl: null,
    status: "In development",
  },
  {
    id: "intelli-credit",
    title: "Intelli-Credit",
    category: "AI · FinTech",
    description:
      "MSME credit assessment platform that extracts figures from financial statements, GST returns and bank statements, reconciles the sources, scores risk with an explainable scorecard and drafts a Credit Appraisal Memo for human review.",
    image: null,
    technologies: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Celery",
      "Redis",
      "LightGBM",
    ],
    githubUrl: "https://github.com/Archi-shaw/Intelli-Credit",
    liveDemoUrl: null,
    status: "Built",
  },
  {
    id: "scriptly",
    title: "Scriptly.ai",
    category: "Full Stack · GenAI",
    description:
      "AI content-generation SaaS with 83 templates across 39 languages, a Markdown editor with AI rewrite tools, and a ledgered credit system with Razorpay billing.",
    image: {
      src: "/projects/scriptly.png",
      alt: "Scriptly.ai landing page with the headline “Generate content, copy & scripts with AI” above a preview of the writing editor",
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "MongoDB",
      "NextAuth",
      "OpenAI",
      "Razorpay",
    ],
    githubUrl: "https://github.com/Archi-shaw/Scriptly.ai",
    liveDemoUrl: null,
    status: "Built",
  },
  {
    id: "cvibe",
    title: "CVibe",
    category: "Full Stack · AI",
    description:
      "Career companion that combines a resume builder and PDF export with explainable job matching, AI writing help that never invents experience, versioned resumes and an application tracker.",
    image: null,
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Claude API",
      "Tesseract.js",
    ],
    githubUrl: "https://github.com/Archi-shaw/CVibe",
    liveDemoUrl: "https://cvibe.onrender.com/",
    status: "Live",
  },
];
