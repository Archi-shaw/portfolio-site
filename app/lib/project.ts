export const projects = [
  {
     id: 1,
    title: "QueryForge AI",
    description:
      "🤖 QueryForge AI transforms natural language into executable GraphQL queries using AI agents and schema-aware reasoning. " +
      "It helps developers explore APIs faster by generating, validating, and explaining queries automatically.\n\n" +
      "Key Features:\n" +
      "• Natural language → GraphQL query generation using AI agents\n" +
      "• Intelligent intent routing for query generation, documentation search, and Q&A\n" +
      "• Retrieval-Augmented Generation (RAG) for semantic documentation understanding\n" +
      "• Automatic query validation and execution preview\n" +
      "• Step-by-step explanation of generated queries\n" +
      "• Interactive developer interface for exploring GraphQL APIs",
    image: "/pic.png",
    link: "https://rune-app.vercel.app",
    tech: ["TypeScript", "Next.js", "Tailwind", "OpenAI",
      "Node.js",
      "GraphQL",
      "LangChain",
      "OpenAI API",
      "FAISS / ChromaDB",
      "Monaco Editor",
    ],
  },
   {
    id: 2,
    title: "CrediSight AI",
    description:
      "💳 CrediSight AI automates corporate credit analysis using financial data, documents, and external intelligence sources. " +
      "It generates structured Credit Appraisal Memos with explainable risk scoring to support faster lending decisions.\n\n" +
      "Key Features:\n" +
      "• Multi-source data ingestion from GST filings, bank statements, and financial reports\n" +
      "• AI document intelligence for extracting insights from complex financial PDFs\n" +
      "• Autonomous research agent for news, regulatory filings, and litigation tracking\n" +
      "• ML-powered credit risk scoring using the Five Cs of Credit framework\n" +
      "• Automated Credit Appraisal Memo (CAM) generation in structured reports\n" +
      "• Explainable lending recommendations with suggested loan limits and risk premiums",
    image: "/projects/pic.png",
    link: "https://ai-notes.vercel.app",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "PostgreSQL",
      "OpenAI",
      "LangChain",
      "Databricks",
    ],
  },
  {
    id: 3,
    title: "Scripty.ai",
    description:
      "✍️ Scripty.ai generates high-quality marketing articles, blogs, and social media content using fine-tuned LLMs. " +
      "It combines prompt engineering with retrieval-based knowledge systems for more accurate and contextual outputs.\n\n" +
      "Key Features:\n" +
      "• AI content generation using fine-tuned large language models\n" +
      "• Advanced prompt engineering for controlled outputs\n" +
      "• Custom dataset training for domain-specific writing styles\n" +
      "• Retrieval-Augmented Generation (RAG) using vector databases\n" +
      "• Semantic search with embeddings for contextual knowledge retrieval\n" +
      "• Scalable API backend for AI content generation",
    image: "/projects/pic.png",
    link: "https://dev-dashboard.vercel.app",
    tech: ["Python", "FastAPI", "React", "TypeScript", "OpenAI", "LangChain", "ChromaDB", "Pinecone"],
  },
  {
    id: 4,
    title: "NeuraVault",
    description:
      "🧠 NeuraVault automatically generates structured developer documentation directly from source code repositories. " +
      "Using AI code analysis, it builds READMEs, API docs, and architecture insights while keeping documentation up to date.\n\n" +
      "Key Features:\n" +
      "• Automatic documentation generation from Git repositories or uploaded codebases\n" +
      "• AI-powered code analysis to infer modules, APIs, and architecture\n" +
      "• Version-controlled documentation with revision tracking and collaboration\n" +
      "• GraphQL API for querying documentation by repository, file path, or version\n" +
      "• Live markdown editor with real-time preview and editing support\n" +
      "• Optional architecture diagram generation using AI",
    image: "/projects/pic.png",
    link: "https://portfolio-os.vercel.app",
    tech: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Apollo GraphQL",
      "Prisma",
      "PostgreSQL",
      "OpenAI",
      "LangChain",
    ],
  },
  {
    id: 5,
    title: "CodeScribe",
    description:
    "☁️ CodeScribe is an AI-powered cloud storage platform that intelligently organizes files using automated content analysis. " +
      "It adds tagging, summarization, and smart search to make managing documents faster and more efficient.\n\n" +
      "Key Features:\n" +
      "• Secure cloud file storage with folder management and access control\n" +
      "• AI-powered tagging and summarization for documents and images\n" +
      "• Asynchronous job processing for background AI analysis\n" +
      "• Metadata-based search for faster document retrieval\n" +
      "• Secure sharing with temporary access links and permissions\n" +
      "• Interactive dashboard for uploading and managing files",
    image: "/projects/pic.png",
    link: "https://code-toolkit.vercel.app",
    tech: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB", "Redis", "BullMQ", "OpenAI API"],
  },
];