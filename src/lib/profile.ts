export interface LinkConfig {
  label: string;
  url: string;
  /** True when the URL is a placeholder that the owner should replace. */
  isPlaceholder?: boolean;
}

export interface EngineeringArea {
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface TechCategory {
  category: string;
  items: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  type: "Education" | "Project" | "Hackathon" | "Certification" | "Internship" | "Open Source";
  title: string;
  organization: string;
  description: string;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  brand: "CRIMSON",
  name: "SHOURYA RAJPUT",
  roleTags: ["AI ENGINEER", "GENERATIVE AI", "AGENTIC SYSTEMS"],
  heroEyebrow: "AI ENGINEER / AGENTIC SYSTEMS DEVELOPER",
  heroHeadline: "I BUILD SYSTEMS THAT THINK, REASON & ACT.",
  heroSubtext:
    "Engineering intelligent applications, multi-agent architectures and scalable software systems that solve real-world problems.",
  location: "India · Open to Remote & International Roles",
  availability: "Open to AI engineering opportunities, internships & collaborations",
  // Replace placeholder values below with your actual profile details and URLs.
  links: {
    email: "your.email@example.com",
    emailIsPlaceholder: true,
    github: "https://github.com/your-github-username",
    githubIsPlaceholder: true,
    linkedin: "https://www.linkedin.com/in/your-linkedin-username",
    linkedinIsPlaceholder: true,
    resumePath: "/resume-shourya-rajput.pdf",
  },
  about: {
    heading: "The Engineer Behind the Systems.",
    paragraphs: [
      "I am a Computer Science undergraduate interested in building intelligent software systems, Generative AI applications and autonomous agentic workflows.",
      "My interests lie at the intersection of software engineering, artificial intelligence and practical problem-solving.",
      "I enjoy understanding how systems work internally, designing reliable architectures and turning ideas into working applications.",
    ],
    details: [
      {
        label: "EDUCATION",
        value: "B.Tech / B.S. in Computer Science (Update University)",
        note: "Configurable in src/lib/profile.ts",
      },
      {
        label: "INTERESTS",
        value: "Agentic AI, RAG Architectures, Backend Systems, Applied ML",
      },
      {
        label: "CURRENT FOCUS",
        value: "Multi-agent orchestration with LangGraph, production FastAPI services & retrieval evaluation",
      },
    ],
  },
  engineeringAreas: [
    {
      index: "01",
      title: "Agentic AI",
      summary:
        "Designing stateful, tool-using workflows that decompose complex tasks and execute reliably.",
      capabilities: [
        "Multi-agent architectures",
        "Tool calling & structured outputs",
        "Workflow orchestration",
        "Human-in-the-loop systems",
      ],
    },
    {
      index: "02",
      title: "Generative AI",
      summary:
        "Building grounded LLM applications engineered for accuracy, traceability and latency.",
      capabilities: [
        "LLM application design",
        "RAG pipelines",
        "Embeddings & vector search",
        "Prompt engineering",
      ],
    },
    {
      index: "03",
      title: "Backend Engineering",
      summary:
        "Creating resilient API layers and data pipelines that power AI systems in real usage.",
      capabilities: [
        "FastAPI & REST APIs",
        "Database design",
        "Authentication patterns",
        "Asynchronous processing",
      ],
    },
    {
      index: "04",
      title: "Machine Learning",
      summary:
        "Integrating vision and ML models into end-to-end inference applications.",
      capabilities: [
        "Model integration",
        "Computer vision pipelines",
        "Data preprocessing",
        "Model evaluation",
      ],
    },
    {
      index: "05",
      title: "Infrastructure",
      summary:
        "Keeping codebases reproducible, versioned and straightforward to ship.",
      capabilities: [
        "Docker containerization",
        "Git & branching workflows",
        "CI/CD fundamentals",
        "Cloud deployment basics",
      ],
    },
  ] satisfies EngineeringArea[],
  techStack: [
    {
      category: "LANGUAGES",
      items: ["Python", "C", "JavaScript", "TypeScript"],
    },
    {
      category: "AI / ML",
      items: ["LangChain", "LangGraph", "RAG", "LLMs", "Embeddings", "EfficientNet"],
    },
    {
      category: "BACKEND",
      items: ["FastAPI", "REST APIs", "Pydantic"],
    },
    {
      category: "DATABASE",
      items: ["PostgreSQL", "SQLite", "FAISS", "Qdrant"],
    },
    {
      category: "TOOLS",
      items: ["Git", "GitHub", "Docker", "VS Code"],
    },
  ] satisfies TechCategory[],
  // Only verified or clearly marked configurable entries. No invented employment history.
  timeline: [
    {
      id: "edu-cs",
      period: "ONGOING",
      type: "Education",
      title: "Undergraduate Studies in Computer Science",
      organization: "Configure University Name in src/lib/profile.ts",
      description:
        "Core coursework in data structures, algorithms, operating systems and databases alongside independent applied AI engineering.",
      isPlaceholder: true,
    },
    {
      id: "proj-approvex",
      period: "PROJECT",
      type: "Project",
      title: "APPROVEX AI — Regulatory Intelligence System",
      organization: "RAG · LangGraph · Qdrant · FastAPI",
      description:
        "Architected a retrieval-augmented regulatory document analysis and compliance monitoring workflow powered by vector search and structured LLM reasoning.",
    },
    {
      id: "proj-career",
      period: "PROJECT",
      type: "Project",
      title: "AI Career Intelligence Platform",
      organization: "LangGraph · Gemini / OpenRouter · Tavily · FastAPI",
      description:
        "Built a multi-step agentic system combining GitHub profile analysis, live job discovery, backend caching and tailored career recommendations.",
    },
    {
      id: "proj-medguard",
      period: "PROJECT",
      type: "Project",
      title: "MedGuard — Medicine Authenticity Detection",
      organization: "EfficientNet-B0 · EasyOCR · SQLite · Python",
      description:
        "Developed a computer vision and OCR pipeline to inspect medicine packaging and cross-reference extracted text against a structured local database.",
    },
  ] satisfies TimelineEntry[],
} as const;

export const NAV_ITEMS = [
  { id: "home", label: "HOME", href: "#home" },
  { id: "work", label: "WORK", href: "#work" },
  { id: "about", label: "ABOUT", href: "#about" },
  { id: "experience", label: "EXPERIENCE", href: "#experience" },
  { id: "contact", label: "CONTACT", href: "#contact" },
] as const;
