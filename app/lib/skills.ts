/**
 * Skills shown on the home page, grouped by area. Each entry is used in at
 * least one public repository on github.com/Archi-shaw.
 */
export type SkillGroup = {
  title: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "C"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "Django", "Django Ninja", "FastAPI", "Flask"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Redis", "pgvector"],
  },
  {
    title: "GenAI & NLP",
    skills: [
      "LangChain",
      "LangGraph",
      "RAG",
      "Sentence-Transformers",
      "Hugging Face Transformers",
      "Pinecone",
      "ChromaDB",
      "FAISS",
    ],
  },
  {
    title: "Tools & Deployment",
    skills: ["Git", "GitHub Actions", "Docker", "Streamlit", "Render", "Vercel"],
  },
];
