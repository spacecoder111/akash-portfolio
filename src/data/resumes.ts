export interface ResumeVariant {
  id: "ai" | "fullstack" | "genai";
  label: string;
  roleTitle: string;
  summary: string;
  projectOrder: ("aura-rag" | "twiggy-genie" | "jobconnect")[];
  skillOrder: string[];
}

export const REAL_RESUMES: ResumeVariant[] = [
  {
    id: "ai",
    label: "AI Engineer",
    roleTitle: "AI Engineer",
    summary:
      "Computer Science undergraduate building AI applications with retrieval, OCR, NLP and LLM tool integration. Experienced in Python, FastAPI, hybrid search, embeddings and evaluation of agent behavior. Combines AI development with backend engineering, automated testing and containerized deployment. Solved 800+ coding problems across competitive programming platforms.",
    projectOrder: ["aura-rag", "twiggy-genie", "jobconnect"],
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
    id: "fullstack",
    label: "Full-Stack Developer",
    roleTitle: "Full-Stack Developer",
    summary:
      "Computer Science undergraduate building full-stack web applications using React, TypeScript, Java Spring Boot, Node.js and Python FastAPI. Experienced in secure API integration, authentication, database-backed services, payment workflows and containerized deployment. Solved 800+ coding problems across competitive programming platforms.",
    projectOrder: ["jobconnect", "twiggy-genie", "aura-rag"],
    skillOrder: [
      "Frontend",
      "Backend & APIs",
      "Languages",
      "Databases",
      "Testing & Tools",
      "AI/ML",
      "CS Fundamentals",
    ],
  },
  {
    id: "genai",
    label: "GenAI / LLM Engineer",
    roleTitle: "Generative AI / LLM Engineer",
    summary:
      "Computer Science undergraduate focused on agentic RAG and LLM-powered applications. Hands-on experience with corrective retrieval, citation verification, MCP tool integration, prompt-injection safeguards and deterministic agent evaluation. Builds and deploys AI services using Python, FastAPI and TypeScript. Solved 800+ coding problems across competitive programming platforms.",
    projectOrder: ["aura-rag", "twiggy-genie", "jobconnect"],
    skillOrder: [
      "AI/ML",
      "Backend & APIs",
      "Languages",
      "Testing & Tools",
      "Databases",
      "Frontend",
      "CS Fundamentals",
    ],
  },
];

export const RESUME_PROJECTS_EXACT: Record<
  "aura-rag" | "twiggy-genie" | "jobconnect",
  {
    title: string;
    stackLine: string;
    bullets: string[];
  }
> = {
  "aura-rag": {
    title: "AURA - Agentic RAG Research Assistant",
    stackLine: "Python, FastAPI, React, SQLite",
    bullets: [
      "Implemented hybrid BM25 and vector retrieval with Reciprocal Rank Fusion (RRF), MMR re-ranking and page-level OCR fallback for scanned PDFs.",
      "Engineered a 7-stage Corrective RAG pipeline spanning intent analysis through citation verification, with streamed answers and transparent execution traces.",
      "Established automated quality checks with 23 pytest tests and GitHub Actions CI; containerized the frontend and backend in a unified Docker image.",
    ],
  },
  "twiggy-genie": {
    title: "Twiggy Genie - Food Ordering AI Agent",
    stackLine: "TypeScript, Node.js, React, MCP",
    bullets: [
      "Validated deterministic agent behavior against 40/40 evaluation intents, with zero constraint violations in the non-LLM engine.",
      "Developed a remote Model Context Protocol (MCP) server with typed, authenticated tools for conversational ordering across 3,000 dishes in 6 Indian cities.",
      "Enforced dietary, allergen, high-value order and prompt-injection safeguards at the application layer rather than relying solely on LLM prompts.",
    ],
  },
  jobconnect: {
    title: "JobConnect - Full-Stack Job Portal",
    stackLine: "Java, Spring Boot, React, MySQL, JWT",
    bullets: [
      "Architected secure REST APIs with JWT authentication, rotating refresh tokens, email OTP verification, role-based access control (RBAC) and rate limiting.",
      "Implemented a TF-IDF resume analyzer with PDF text extraction to support automated analysis of uploaded resumes.",
      "Integrated Razorpay payments with signature verification and idempotent webhook handling to prevent duplicate event processing.",
    ],
  },
};

export const RESUME_SKILLS_EXACT: { label: string; value: string }[] = [
  { label: "AI/ML", value: "RAG, LangGraph, LangChain, MCP, Gemini, HuggingFace Embeddings, OCR, NLP Basics" },
  { label: "Languages", value: "Java, Python, TypeScript, JavaScript, SQL, HTML, CSS" },
  { label: "Backend & APIs", value: "Spring Boot, Spring Data JPA, FastAPI, Node.js, Express.js, REST APIs" },
  { label: "Databases", value: "MySQL, SQLite, ChromaDB (Vector Search)" },
  { label: "Testing & Tools", value: "pytest, JUnit, Mockito, Docker, GitHub Actions, GitHub, Maven, VS Code" },
  { label: "Frontend", value: "React, Streamlit, Responsive Design" },
  { label: "CS Fundamentals", value: "Data Structures & Algorithms, OOP, DBMS, OS, Computer Networks" },
];
