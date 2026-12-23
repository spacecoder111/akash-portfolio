export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  filterGroup: "AI" | "FULLSTACK";
  year: string;
  tagline: string;
  problem: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  repoUrl: string;
  liveUrl: string;
  liveStatus?: "LIVE" | "IN_DEVELOPMENT";
  previewSpec: {
    file: string;
    endpoint: string;
    codeSnippet: string;
    notes: string[];
  };
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
}

export const PROFILE = {
  name: "Akash",
  fullName: "Akash Kumar",
  role: "AI & Full-Stack Software Engineer",
  statusLabel: "Open to 2027 roles & internships",
  location: "Vadodara, Gujarat · India",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "akash319799@gmail.com",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+91-9142524773",
  github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/spacecoder111",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ??
    "https://www.linkedin.com/in/akash-kumar-067782291/",
  bio: "Computer Science undergraduate at Parul University building AI applications with retrieval, OCR, and MCP tool integration — paired with Spring Boot & FastAPI backends, automated tests, and Dockerized deployments.",
  stats: [
    { value: "800+", label: "Problems solved" },
    { value: "7.9", label: "B.Tech CGPA" },
    { value: "2", label: "Hackathons" },
    { value: "3", label: "Certifications" },
  ],
};

export const EDUCATION = {
  school: "Parul University",
  degree: "Bachelor of Technology, Computer Science & Engineering",
  location: "Vadodara, Gujarat",
  period: "Jul 2023 – Present (Expected 2027)",
  cgpa: "7.9 / 10.0",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aura-rag",
    index: "01",
    title: "AURA — Agentic RAG Research Assistant",
    shortTitle: "AURA",
    category: "Agentic RAG · Hybrid Search",
    filterGroup: "AI",
    year: "2026",
    tagline:
      "7-stage Corrective RAG assistant combining BM25 + vector search (RRF & MMR), page-level OCR fallback, streamed answers, and citation verification.",
    problem:
      "Plain vector RAG breaks on exact keyword matches, scanned PDFs, and multi-document questions — often citing irrelevant passages without verification.",
    summary:
      "I built AURA with Python, FastAPI, React, SQLite, and ChromaDB. It runs a 7-stage Corrective RAG pipeline from intent analysis through citation verification, pairs BM25 and dense retrieval via Reciprocal Rank Fusion (RRF) and MMR re-ranking, falls back to page-level OCR for scanned PDFs, and streams answers with transparent execution traces. Verified by 23 pytest tests, GitHub Actions CI, and a unified Docker image.",
    highlights: [
      "Hybrid BM25 + vector retrieval with Reciprocal Rank Fusion (RRF) and MMR re-ranking.",
      "7-stage Corrective RAG pipeline spanning intent analysis through citation verification with streamed traces.",
      "Page-level OCR fallback handles scanned PDFs cleanly without corrupting native text chunks.",
      "23 automated pytest tests, GitHub Actions CI, and unified frontend + backend Docker image.",
    ],
    metrics: [
      { label: "Pipeline", value: "7 stages" },
      { label: "Test suite", value: "23 pytest" },
      { label: "Retrieval", value: "BM25 + RRF" },
      { label: "Deploy", value: "Docker CI" },
    ],
    stack: ["Python", "FastAPI", "React", "SQLite", "ChromaDB", "LangGraph", "OCR"],
    repoUrl: "https://github.com/spacecoder111",
    liveUrl:
      process.env.NEXT_PUBLIC_AURA_LIVE_URL ||
      "https://aura-agentic-rag-production.up.railway.app",
    liveStatus: "LIVE",
    previewSpec: {
      file: "graph/workflow.py",
      endpoint: "POST /api/chat",
      codeSnippet: `intent = self.router.route(query, has_documents=bool(workspace_path))

graph.add_conditional_edges("route", self.route_edge, {
    "general": "generate_general",   # bypass retrieval when not needed
    "document": "retrieve",          # hybrid BM25 + vector + RRF + MMR
})`,
      notes: [
        "Streams tokens alongside step-by-step execution traces for transparency.",
        "Page-level OCR activates only when a PDF page lacks selectable text.",
        "Frontend and FastAPI backend package together inside one Docker image.",
      ],
    },
  },
  {
    slug: "twiggy-genie",
    index: "02",
    title: "Twiggy Genie — Food Ordering AI Agent",
    shortTitle: "Twiggy Genie",
    category: "Remote MCP Server · AI Agent",
    filterGroup: "AI",
    year: "2026",
    tagline:
      "Conversational food-ordering agent powered by a remote Model Context Protocol (MCP) server across 3,000 dishes in 6 Indian cities.",
    problem:
      "Letting an LLM place real orders purely via system prompts risks dietary violations, allergen mistakes, runaway cart totals, and prompt injection.",
    summary:
      "Built with TypeScript, Node.js, React, and MCP, Twiggy Genie exposes typed, authenticated tools over a remote MCP server covering 3,000 dishes in 6 Indian cities. Dietary rules, allergen exclusions, high-value order checks, and prompt-injection safeguards are enforced strictly at the application layer rather than trusting prompts alone — passing 40/40 evaluation intents with zero constraint violations in the deterministic engine.",
    highlights: [
      "Validated deterministic agent behavior across 40/40 evaluation intents with zero constraint violations.",
      "Remote MCP server exposes typed, authenticated ordering tools across 3,000 dishes in 6 Indian cities.",
      "Application-layer guards enforce dietary, allergen, high-value order, and prompt-injection checks.",
      "Built end-to-end with TypeScript, Node.js, React, and clean streaming tool-call UI.",
    ],
    metrics: [
      { label: "Eval score", value: "40 / 40" },
      { label: "Catalog", value: "3,000 dishes" },
      { label: "Coverage", value: "6 cities" },
      { label: "Violations", value: "0 in engine" },
    ],
    stack: ["TypeScript", "Node.js", "React", "MCP", "Tool Safety", "REST APIs"],
    repoUrl: "https://github.com/spacecoder111",
    liveUrl:
      process.env.NEXT_PUBLIC_TWIGGY_LIVE_URL ||
      "https://twiggy-genie-production-6effde9e.up.railway.app/",
    liveStatus: "LIVE",
    previewSpec: {
      file: "guardrails/orderPolicy.ts",
      endpoint: "POST /mcp",
      codeSnippet: `// Enforce dietary & allergen safety in code — never rely on prompt text alone
export function validateCartAction(user: UserPrefs, dish: Dish, cartTotal: number) {
  if (hasAllergenConflict(user.allergens, dish.allergens)) {
    return { allowed: false, reason: "ALLERGEN_CONFLICT" };
  }
  if (user.diet === "veg" && !dish.isVeg) {
    return { allowed: false, reason: "DIETARY_MISMATCH" };
  }
  if (cartTotal + dish.price > user.highValueThreshold) {
    return { allowed: false, reason: "REQUIRES_EXPLICIT_CONFIRM" };
  }
  return { allowed: true };
}`,
      notes: [
        "Typed MCP tool schemas prevent malformed arguments from reaching cart state.",
        "Every user-facing safety rule runs deterministically before mutating an order.",
        "40-intent evaluation harness runs independently of any LLM API.",
      ],
    },
  },
  {
    slug: "jobconnect",
    index: "03",
    title: "JobConnect — Full-Stack Job Portal",
    shortTitle: "JobConnect",
    category: "Full-Stack SaaS · Payments & Auth",
    filterGroup: "FULLSTACK",
    year: "2026",
    tagline:
      "Job portal and ATS resume optimizer featuring rotating JWT refresh tokens, email OTP, RBAC, TF-IDF resume scoring, and Razorpay webhooks.",
    problem:
      "Many full-stack portfolio apps skip real authentication hygiene, webhook verification, and safe document processing.",
    summary:
      "Engineered with Java, Spring Boot, React, MySQL, and JWT. Implements secure REST APIs with short-lived access tokens, rotating HttpOnly refresh tokens with reuse detection, email OTP verification, role-based access control (RBAC), and rate limiting. Includes a TF-IDF resume analyzer with PDF text extraction (Apache PDFBox) plus Razorpay payments protected by HMAC signature verification and idempotent webhook locking.",
    highlights: [
      "JWT auth with rotating refresh tokens, email OTP verification, RBAC, and IP rate limiting.",
      "TF-IDF resume analyzer with PDF text extraction and selectable-text OpenPDF exports.",
      "Razorpay integration with constant-time signature verification and idempotent webhook handling.",
      "Deployed with Flyway-versioned MySQL schema and clean React + TypeScript frontend.",
    ],
    metrics: [
      { label: "Auth", value: "JWT + OTP" },
      { label: "Payments", value: "Razorpay" },
      { label: "ATS Engine", value: "TF-IDF" },
      { label: "Database", value: "MySQL + Flyway" },
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL", "JWT", "Razorpay", "PDFBox"],
    repoUrl: "https://github.com/spacecoder111/jobconnect",
    liveUrl:
      process.env.NEXT_PUBLIC_JOBCONNECT_LIVE_URL ||
      "https://jobconnect-jade.vercel.app",
    liveStatus: "LIVE",
    previewSpec: {
      file: "RazorpayWebhookController.java",
      endpoint: "POST /api/webhooks/razorpay",
      codeSnippet: `// Constant-time signature verification + idempotent webhook processing
boolean valid = MessageDigest.isEqual(expectedHmac, receivedHmac);
if (!valid) throw new InvalidSignatureException();

if (webhookRepo.existsByEventId(eventId)) return ResponseEntity.ok("duplicate");
paymentRepo.lockByOrderId(orderId).markCaptured();`,
      notes: [
        "Email OTPs are hashed with SHA-256 + pepper with expiry and attempt caps.",
        "Pessimistic row locking prevents duplicate order updates under retried webhooks.",
        "Validates %PDF- magic bytes before passing uploaded resumes to Apache PDFBox.",
      ],
    },
  },
  {
    slug: "auto-sre",
    index: "04",
    title: "Auto-SRE — Self-Healing Production Engineer",
    shortTitle: "Auto-SRE",
    category: "Distributed Systems · AI Sandbox",
    filterGroup: "AI",
    year: "2026",
    tagline:
      "Intercepts unhandled 500 crashes, deduplicates crash storms via SHA-256, verifies LangGraph patches in an offline Docker sandbox, and opens PRs.",
    problem:
      "Letting autonomous coding agents execute untested fixes directly on the host introduces secret leakage, crash-storm token burn, and broken commits.",
    summary:
      "Dual-plane architecture combining a Java 21 / Spring Boot 3.4 Control Plane (PostgreSQL 16, Flyway, SHA-256 stack deduplication) with a Python 3.11 / FastAPI / LangGraph AI Worker. Extracts surgical AST + 1-hop helper slices, runs a cyclic self-correction loop (MAX_RETRIES=3) inside an ephemeral network-disabled Docker container (512MB RAM, 1 CPU, cap_drop=ALL, 30s timeout), and opens verified GitHub Pull Requests.",
    highlights: [
      "SHA-256 crash-storm deduplication collapses repeated production 500s into a single incident.",
      "AST-based code slicer feeds exact enclosing functions and 1-hop helpers to the agent.",
      "Air-gapped Docker sandbox (network=none, 512MB, 1 CPU, cap_drop=ALL, 30s kill timeout).",
      "Automated 6-bug evaluation harness tracking Pass@1, Pass@3, MTTR, and token cost.",
    ],
    metrics: [
      { label: "Sandbox net", value: "Offline" },
      { label: "Retry loop", value: "Max 3" },
      { label: "Eval suite", value: "6 bugs" },
      { label: "Control plane", value: "Spring Boot" },
    ],
    stack: ["Java 21", "Spring Boot", "Python", "FastAPI", "LangGraph", "Docker", "PostgreSQL"],
    repoUrl: "https://github.com/spacecoder111/auto-sre",
    liveUrl: process.env.NEXT_PUBLIC_AUTOSRE_LIVE_URL ?? "",
    liveStatus: "IN_DEVELOPMENT",
    previewSpec: {
      file: "DeduplicationService.java",
      endpoint: "POST /api/v1/incidents",
      codeSnippet: `String sig = sha256(repoUrl + "|" + excType + "|" + top3NormalizedFrames);

return repo.findBySignature(sig)
  .map(inc -> IncidentResponse.deduplicated(inc)) // HTTP 200
  .orElseGet(() -> dispatchWorker(persistPending(req, sig))); // HTTP 202`,
      notes: [
        "Separates durable JVM state management from Python AST/Docker/LLM execution.",
        "Diff validator rejects path traversal (../) before running git apply.",
        "Includes DRY_RUN_PR mode for zero-credential local testing.",
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "AI / ML",
    items: ["RAG", "LangGraph", "LangChain", "MCP", "Gemini", "HuggingFace Embeddings", "OCR", "NLP"],
  },
  {
    label: "Backend & APIs",
    items: ["Spring Boot", "Spring Data JPA", "FastAPI", "Node.js", "Express.js", "REST APIs", "JWT / RBAC"],
  },
  {
    label: "Languages",
    items: ["Java", "Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    label: "Databases",
    items: ["MySQL", "PostgreSQL", "SQLite", "ChromaDB"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Streamlit", "Responsive Design"],
  },
  {
    label: "Testing & Tools",
    items: ["pytest", "JUnit", "Mockito", "Docker", "GitHub Actions", "Maven", "Git"],
  },
  {
    label: "CS Fundamentals",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

export const CERTIFICATIONS: CredentialItem[] = [
  {
    title: "AI Fundamentals with IBM SkillsBuild",
    issuer: "Cisco Networking Academy & IBM",
    date: "Sep 2025",
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    date: "Aug 2025",
  },
  {
    title: "Computer Networks",
    issuer: "NPTEL (IIT / NIT)",
    date: "2025",
  },
];

export const ACHIEVEMENTS: CredentialItem[] = [
  {
    title: "Guidewire DEVTrails University Hackathon",
    issuer: "Guidewire, EY & National Insurance Academy",
    date: "2026",
  },
  {
    title: "Vadodara Hackathon 6.0",
    issuer: "Parul Innovation & Entrepreneurship Research Centre",
    date: "Sep 2025",
  },
  {
    title: "800+ Competitive Programming Problems",
    issuer: "LeetCode, Codeforces, CodeChef, HackerRank, InterviewBit & SPOJ",
    date: "Ongoing",
  },
];

export const RESUME_TEXT = `AKASH KUMAR
AI & Full-Stack Software Engineer
+91-9142524773 | akash319799@gmail.com | https://www.linkedin.com/in/akash-kumar-067782291/ | https://github.com/spacecoder111

SUMMARY
Computer Science undergraduate building AI applications with retrieval, OCR, NLP and LLM tool integration.
Experienced in Python, FastAPI, Spring Boot, React, TypeScript, hybrid search, embeddings, and agent evaluation.
Solved 800+ coding problems across competitive programming platforms.

EDUCATION
Parul University — Vadodara, Gujarat (Jul 2023 – Present, Expected 2027)
B.Tech, Computer Science & Engineering | CGPA: 7.9 / 10.0

PROJECTS
1. AURA — Agentic RAG Research Assistant (Python, FastAPI, React, SQLite, ChromaDB)
   - Hybrid BM25 + vector retrieval with Reciprocal Rank Fusion (RRF), MMR re-ranking & page-level OCR fallback.
   - 7-stage Corrective RAG pipeline spanning intent analysis through citation verification with streamed traces.
   - 23 pytest tests, GitHub Actions CI, and unified Docker image.

2. Twiggy Genie — Food Ordering AI Agent (TypeScript, Node.js, React, MCP)
   - Validated deterministic agent behavior against 40/40 evaluation intents with zero constraint violations.
   - Remote MCP server with typed, authenticated tools across 3,000 dishes in 6 Indian cities.
   - Application-layer dietary, allergen, high-value order, and prompt-injection safeguards.

3. JobConnect — Full-Stack Job Portal (Java, Spring Boot, React, MySQL, JWT)
   - Secure REST APIs with JWT auth, rotating refresh tokens, email OTP, RBAC, and rate limiting.
   - TF-IDF resume analyzer with PDF text extraction; Razorpay signature verification & idempotent webhooks.

4. Auto-SRE — Self-Healing Production Engineer (Java 21, Spring Boot, Python, LangGraph, Docker, PostgreSQL)
   - Dual-plane crash deduplication (SHA-256) + LangGraph patch loop verified in offline Docker sandbox.

TECHNICAL SKILLS
- AI/ML: RAG, LangGraph, LangChain, MCP, Gemini, HuggingFace Embeddings, OCR, NLP Basics
- Languages: Java, Python, TypeScript, JavaScript, SQL, HTML, CSS
- Backend & APIs: Spring Boot, Spring Data JPA, FastAPI, Node.js, Express.js, REST APIs
- Databases: MySQL, PostgreSQL, SQLite, ChromaDB
- Testing & Tools: pytest, JUnit, Mockito, Docker, GitHub Actions, Maven, Git
- Frontend: React, Next.js, Streamlit, Responsive Design
- CS Fundamentals: DSA, OOP, DBMS, OS, Computer Networks

CERTIFICATIONS
- AI Fundamentals with IBM SkillsBuild — Cisco Networking Academy & IBM (Sep 2025)
- AWS Academy Cloud Foundations — AWS Academy (Aug 2025)
- Computer Networks — NPTEL (IIT/NIT) (2025)

ACHIEVEMENTS
- Guidewire DEVTrails University Hackathon — Guidewire, EY & National Insurance Academy (2026)
- Vadodara Hackathon 6.0 — Parul Innovation & Entrepreneurship Research Centre (Sep 2025)
- Solved 800+ competitive programming problems across LeetCode, Codeforces, CodeChef, HackerRank, InterviewBit & SPOJ.
`;
