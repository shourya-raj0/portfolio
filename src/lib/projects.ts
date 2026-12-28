export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  problem: string;
  approach: string;
  techStack: string[];
  features: string[];
  architecture: ArchitectureNode[];
  githubUrl: string;
  githubIsPlaceholder?: boolean;
  liveUrl?: string;
  liveIsPlaceholder?: boolean;
  statusNote: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "ai-career-intelligence",
    number: "01",
    name: "AI Career Intelligence Platform",
    category: "GENERATIVE AI / AGENTIC SYSTEMS",
    description:
      "An AI-powered career intelligence platform that analyzes GitHub profiles, evaluates technical skills, discovers relevant job opportunities and generates personalized career recommendations.",
    problem:
      "Developers often spend hours manually cross-referencing their repository history against scattered job boards without clear visibility into skill gaps or role alignment.",
    approach:
      "Designed a FastAPI backend orchestrating LangGraph workflows that ingest GitHub profile signals, query live job listings through Tavily, cache repeated lookups in PostgreSQL/SQLite, and synthesize actionable recommendations via Gemini and OpenRouter models.",
    techStack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Gemini / OpenRouter",
      "PostgreSQL / SQLite",
      "Tavily",
      "Streamlit",
    ],
    features: [
      "GitHub profile analysis",
      "Career intelligence",
      "Job discovery",
      "AI-powered recommendations",
      "Caching and backend APIs",
    ],
    architecture: [
      { id: "github", label: "GitHub API", sublabel: "Repos & Signals" },
      { id: "graph", label: "LangGraph", sublabel: "Agent Workflow", highlight: true },
      { id: "search", label: "Tavily + LLM", sublabel: "Jobs & Reasoning" },
      { id: "store", label: "Cache & DB", sublabel: "Postgres / SQLite" },
      { id: "ui", label: "Streamlit", sublabel: "Recommendations" },
    ],
    githubUrl: "https://github.com/your-github-username/ai-career-intelligence",
    githubIsPlaceholder: true,
    liveUrl: undefined,
    statusNote: "Repository & live demo links configurable in src/lib/projects.ts",
  },
  {
    id: "approvex-ai",
    number: "02",
    name: "APPROVEX AI",
    category: "RAG / REGULATORY INTELLIGENCE",
    description:
      "An AI-based regulatory approval workflow and compliance monitoring system designed to simplify complex regulatory document analysis.",
    problem:
      "Reviewing dense regulatory documentation and verifying compliance requirements manually is slow, fragmented and difficult to audit consistently across teams.",
    approach:
      "Built a retrieval-augmented generation pipeline backed by Qdrant vector storage and LangGraph orchestration behind FastAPI endpoints, allowing structured compliance checks against grounded source excerpts with Gemini.",
    techStack: ["Python", "FastAPI", "RAG", "LangGraph", "Qdrant", "Gemini"],
    features: [
      "Regulatory document intelligence",
      "Retrieval-augmented generation",
      "Compliance monitoring",
      "Workflow automation",
    ],
    architecture: [
      { id: "docs", label: "Documents", sublabel: "Parse & Chunk" },
      { id: "qdrant", label: "Qdrant", sublabel: "Vector Index" },
      { id: "rag", label: "LangGraph", sublabel: "RAG Pipeline", highlight: true },
      { id: "llm", label: "Gemini", sublabel: "Grounded Check" },
      { id: "api", label: "FastAPI", sublabel: "Approval Flow" },
    ],
    githubUrl: "https://github.com/your-github-username/approvex-ai",
    githubIsPlaceholder: true,
    liveUrl: undefined,
    statusNote: "Repository & live demo links configurable in src/lib/projects.ts",
  },
  {
    id: "medguard",
    number: "03",
    name: "MedGuard",
    category: "COMPUTER VISION / MACHINE LEARNING",
    description:
      "A medicine authenticity detection system using deep learning and OCR to analyze medicine packaging and identify potential counterfeit products.",
    problem:
      "Counterfeit or tampered medicine packaging is difficult to spot visually without structured inspection of both visual cues and printed label identifiers.",
    approach:
      "Combined an EfficientNet-B0 image classifier with EasyOCR text extraction in a Python pipeline that cross-checks extracted packaging attributes against a local SQLite reference database to flag discrepancies.",
    techStack: [
      "Python",
      "EfficientNet-B0",
      "EasyOCR",
      "SQLite",
      "Computer Vision",
    ],
    features: [
      "Image classification",
      "OCR-based text extraction",
      "Medicine database comparison",
      "Authenticity analysis",
    ],
    architecture: [
      { id: "img", label: "Packaging", sublabel: "Image Input" },
      { id: "cv", label: "EfficientNet-B0", sublabel: "Classification", highlight: true },
      { id: "ocr", label: "EasyOCR", sublabel: "Text Extract" },
      { id: "db", label: "SQLite", sublabel: "Reference Match" },
      { id: "verdict", label: "Analysis", sublabel: "Risk Output" },
    ],
    githubUrl: "https://github.com/your-github-username/medguard",
    githubIsPlaceholder: true,
    liveUrl: undefined,
    statusNote: "Repository & live demo links configurable in src/lib/projects.ts",
  },
];
