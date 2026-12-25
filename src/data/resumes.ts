export interface ResumeVariant {
  id: "ai" | "sde" | "backend";
  label: string;
  roleTitle: string;
  filename: string;
  updatedAt: string;
  summary: string;
  projectOrder: ("aura" | "twiggy-genie" | "jobconnect" | "auto-sre")[];
  skillOrder: string[];
}

export const RESUME_UPDATED_AT = "Updated Dec 2026";

export const REAL_RESUMES: ResumeVariant[] = [
  {
    id: "ai",
    label: "AI / GenAI Engineer",
    roleTitle: "AI / Generative AI Engineer",
    filename: "Akash_Kumar_AI_Engineer_Resume.pdf",
    updatedAt: RESUME_UPDATED_AT,
    summary:
      "Computer Science undergraduate building AI applications with corrective retrieval, OCR, MCP tool integration, and deterministic agent evaluation. Experienced in Python, FastAPI, LangGraph, hybrid search, and containerized deployment. Solved 800+ coding problems across competitive programming platforms.",
    projectOrder: ["aura", "twiggy-genie", "jobconnect"],
    skillOrder: [
      "AI/ML",
      "Languages",
      "Backend & APIs",
      "Databases",
      "Testing & Tools",
      "Frontend",
      "CS Fundamentals",
    ],
  },
  {
    id: "sde",
    label: "Software Development Engineer",
    roleTitle: "Software Development Engineer",
    filename: "Akash_Kumar_SDE_Resume.pdf",
    updatedAt: RESUME_UPDATED_AT,
    summary:
      "Computer Science undergraduate building full-stack web applications using React, TypeScript, Java Spring Boot, Node.js, and Python FastAPI. Experienced in secure API design, authentication, database-backed services, payment workflows, and automated testing. Solved 800+ coding problems across competitive programming platforms.",
    projectOrder: ["jobconnect", "twiggy-genie", "aura"],
    skillOrder: [
      "Languages",
      "Backend & APIs",
      "Frontend",
      "Databases",
      "Testing & Tools",
      "AI/ML",
      "CS Fundamentals",
    ],
  },
  {
    id: "backend",
    label: "Java Backend Engineer",
    roleTitle: "Java Backend Engineer",
    filename: "Akash_Kumar_Java_Backend_Resume.pdf",
    updatedAt: RESUME_UPDATED_AT,
    summary:
      "Computer Science undergraduate focused on Java 21 and Spring Boot backend systems, REST API design, authentication hardening, relational databases, and fault-tolerant workflows. Experienced with JWT rotation, RBAC, Flyway migrations, idempotent Razorpay webhooks, and Dockerized services. Solved 800+ coding problems across competitive programming platforms.",
    projectOrder: ["jobconnect", "auto-sre", "aura"],
    skillOrder: [
      "Backend & APIs",
      "Languages",
      "Databases",
      "Testing & Tools",
      "CS Fundamentals",
      "AI/ML",
      "Frontend",
    ],
  },
];

export const RESUME_PROJECTS_EXACT: Record<
  "aura" | "twiggy-genie" | "jobconnect" | "auto-sre",
  {
    title: string;
    stackLine: string;
    liveUrl?: string;
    repoUrl: string;
    bullets: string[];
  }
> = {
  aura: {
    title: "AURA - Agentic RAG Research Assistant",
    stackLine: "Python, FastAPI, React, SQLite",
    liveUrl: "https://aura-agentic-rag-production.up.railway.app",
    repoUrl: "https://github.com/spacecoder111/aura-agentic-rag",
    bullets: [
      "Implemented hybrid BM25 and vector retrieval with Reciprocal Rank Fusion (RRF), MMR re-ranking and page-level OCR fallback for scanned PDFs.",
      "Engineered a 7-stage Corrective RAG pipeline spanning intent analysis through citation verification, with streamed answers and transparent execution traces.",
      "Established automated quality checks with 23 pytest tests and GitHub Actions CI; containerized the frontend and backend in a unified Docker image.",
    ],
  },
  "twiggy-genie": {
    title: "Twiggy Genie - Food Ordering AI Agent",
    stackLine: "TypeScript, Node.js, React, MCP",
    liveUrl: "https://twiggy-genie-production-6effde9e.up.railway.app/",
    repoUrl: "https://github.com/spacecoder111/twiggy-genie",
    bullets: [
      "Validated deterministic agent behavior against 40/40 evaluation scenarios, with zero constraint violations in the non-LLM engine.",
      "Developed a remote Model Context Protocol (MCP) server with typed, authenticated tools for conversational ordering across 3,000 dishes in 6 Indian cities.",
      "Enforced dietary, allergen, high-value order and prompt-injection safeguards at the application layer rather than relying solely on LLM prompts.",
    ],
  },
  jobconnect: {
    title: "JobConnect - Full-Stack Job Portal",
    stackLine: "Java, Spring Boot, React, MySQL, JWT",
    liveUrl: "https://jobconnect-jade.vercel.app",
    repoUrl: "https://github.com/spacecoder111/jobconnect",
    bullets: [
      "Architected secure REST APIs with JWT authentication, rotating refresh tokens, email OTP verification, role-based access control (RBAC) and rate limiting.",
      "Implemented a TF-IDF resume analyzer with PDF text extraction to support automated analysis of uploaded resumes.",
      "Integrated Razorpay payments with signature verification and idempotent webhook handling to prevent duplicate event processing.",
    ],
  },
  "auto-sre": {
    title: "Auto-SRE - Self-Healing Production Engineer (In Progress)",
    stackLine: "Java 21, Spring Boot, Python, LangGraph, Docker",
    repoUrl: "https://github.com/spacecoder111/auto-sre",
    bullets: [
      "Separated durable incident ingestion and SHA-256 crash-storm deduplication (Spring Boot 3.4, PostgreSQL, Flyway) from a Python LangGraph worker.",
      "Implemented AST-based code slicing to extract enclosing functions and 1-hop helpers instead of noisy vector retrieval.",
      "Built air-gapped Docker sandbox verification (network disabled, 512MB RAM, 1 CPU, cap_drop=ALL, 30s timeout) with path-traversal diff checks.",
    ],
  },
};

export const RESUME_SKILLS_EXACT: { label: string; value: string }[] = [
  { label: "AI/ML", value: "RAG, LangGraph, LangChain, MCP, Gemini, HuggingFace Embeddings, OCR, NLP Basics" },
  { label: "Languages", value: "Java, Python, TypeScript, JavaScript, SQL, HTML, CSS" },
  { label: "Backend & APIs", value: "Spring Boot, Spring Data JPA, FastAPI, Node.js, Express.js, REST APIs" },
  { label: "Databases", value: "PostgreSQL, MySQL, SQLite, ChromaDB (Vector Search)" },
  { label: "Testing & Tools", value: "pytest, JUnit, Mockito, Docker, GitHub Actions, GitHub, Maven, VS Code" },
  { label: "Frontend", value: "React, Next.js, Streamlit, Responsive Design" },
  { label: "CS Fundamentals", value: "Data Structures & Algorithms, OOP, DBMS, OS, Computer Networks" },
];
