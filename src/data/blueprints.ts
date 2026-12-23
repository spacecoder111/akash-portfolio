export interface BlueprintNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  latency: string;
  protocol: string;
  details: string;
}

export interface BlueprintEdge {
  from: string;
  to: string;
  dashed?: boolean;
  accent?: boolean;
}

export interface SystemBlueprint {
  slug: string;
  title: string;
  summary: string;
  nodes: BlueprintNode[];
  edges: BlueprintEdge[];
}

export const SYSTEM_BLUEPRINTS: Record<string, SystemBlueprint> = {
  "aura-rag": {
    slug: "aura-rag",
    title: "7-Stage Corrective RAG & Hybrid Retrieval Pipeline",
    summary: "BM25 + vector search fused via RRF, re-ranked with MMR, with page-level OCR fallback.",
    nodes: [
      {
        id: "ui",
        label: "React Client",
        sublabel: "Stream + traces",
        x: 11,
        y: 50,
        latency: "SSE stream",
        protocol: "HTTPS",
        details: "Displays streamed answers alongside transparent execution traces and verified citations.",
      },
      {
        id: "api",
        label: "FastAPI Gateway",
        sublabel: "Intent analysis",
        x: 36,
        y: 26,
        latency: "Stage 1–2",
        protocol: "ASGI",
        details: "Classifies intent and routes general queries separately from document-grounded questions.",
      },
      {
        id: "ocr",
        label: "OCR Fallback",
        sublabel: "Page-level OCR",
        x: 36,
        y: 74,
        latency: "Scanned PDF",
        protocol: "Tesseract",
        details: "Triggered per page only when embedded text is missing, preserving clean chunk quality.",
      },
      {
        id: "hybrid",
        label: "BM25 + Vector",
        sublabel: "RRF + MMR rank",
        x: 64,
        y: 26,
        latency: "Stage 3–5",
        protocol: "Chroma + SQLite",
        details: "Fuses lexical BM25 hits with dense embeddings via Reciprocal Rank Fusion and MMR diversity ranking.",
      },
      {
        id: "db",
        label: "SQLite + Chroma",
        sublabel: "Local persist",
        x: 64,
        y: 74,
        latency: "Indexed",
        protocol: "Embedded",
        details: "Stores metadata, document chunks, traces, and workspace-isolated embeddings.",
      },
      {
        id: "verify",
        label: "Citation Verify",
        sublabel: "Corrective check",
        x: 89,
        y: 50,
        latency: "Stage 6–7",
        protocol: "Grounded",
        details: "Verifies answer grounding and attaches exact source citations before streaming back to the user.",
      },
    ],
    edges: [
      { from: "ui", to: "api", accent: true },
      { from: "api", to: "hybrid", accent: true },
      { from: "api", to: "ocr" },
      { from: "ocr", to: "db" },
      { from: "hybrid", to: "db", dashed: true },
      { from: "hybrid", to: "verify", accent: true },
      { from: "verify", to: "ui", dashed: true },
    ],
  },
  "twiggy-genie": {
    slug: "twiggy-genie",
    title: "Remote MCP Ordering Server & Deterministic Safeguards",
    summary: "All dietary, allergen, high-value, and prompt-injection checks run in application code.",
    nodes: [
      {
        id: "client",
        label: "React Web Agent",
        sublabel: "Chat + live cart",
        x: 13,
        y: 50,
        latency: "Live UI",
        protocol: "HTTPS",
        details: "Conversational ordering interface showing real-time tool calls, cart updates, and order status.",
      },
      {
        id: "mcp",
        label: "Remote MCP",
        sublabel: "Typed tools /mcp",
        x: 42,
        y: 28,
        latency: "Auth bearer",
        protocol: "MCP HTTP",
        details: "Exposes strongly-typed, authenticated tools for menu search, filtering, cart edits, and checkout.",
      },
      {
        id: "evals",
        label: "Eval Harness",
        sublabel: "40 / 40 intents",
        x: 42,
        y: 74,
        latency: "0 violations",
        protocol: "Deterministic",
        details: "Validates agent policy decisions directly against 40 evaluation intents without relying on LLM luck.",
      },
      {
        id: "guards",
        label: "Policy Guards",
        sublabel: "App-layer rules",
        x: 70,
        y: 28,
        latency: "Pre-commit",
        protocol: "TypeScript",
        details: "Blocks allergen conflicts, dietary mismatches, prompt injections, and unconfirmed high-value carts.",
      },
      {
        id: "catalog",
        label: "Menu Catalog",
        sublabel: "3,000 dishes",
        x: 89,
        y: 50,
        latency: "6 cities",
        protocol: "Node.js",
        details: "Structured restaurant and dish catalog across 6 Indian cities with dietary & allergen metadata.",
      },
    ],
    edges: [
      { from: "client", to: "mcp", accent: true },
      { from: "mcp", to: "guards", accent: true },
      { from: "guards", to: "catalog", accent: true },
      { from: "evals", to: "guards", dashed: true },
      { from: "catalog", to: "client", dashed: true },
    ],
  },
  jobconnect: {
    slug: "jobconnect",
    title: "Auth Rotation, ATS Analysis & Razorpay Webhook Flow",
    summary: "Security-first Spring Boot + MySQL backend with idempotent payment locking.",
    nodes: [
      {
        id: "web",
        label: "React Frontend",
        sublabel: "In-memory JWT",
        x: 12,
        y: 50,
        latency: "SPA",
        protocol: "HTTPS + Cookie",
        details: "Holds short-lived access tokens in memory while refresh cookies rotate securely via HttpOnly.",
      },
      {
        id: "auth",
        label: "Spring Security",
        sublabel: "RBAC + Email OTP",
        x: 38,
        y: 26,
        latency: "Rate limited",
        protocol: "Filter chain",
        details: "Handles JWT rotation with reuse detection, BCrypt hashing, email OTP verification, and role checks.",
      },
      {
        id: "ats",
        label: "ATS Analyzer",
        sublabel: "TF-IDF + PDFBox",
        x: 38,
        y: 74,
        latency: "PDF extract",
        protocol: "REST API",
        details: "Extracts text from uploaded PDFs, scores keyword relevance via TF-IDF, and exports clean resumes.",
      },
      {
        id: "pay",
        label: "Razorpay Hook",
        sublabel: "HMAC signature",
        x: 68,
        y: 26,
        latency: "Idempotent",
        protocol: "Webhook POST",
        details: "Verifies Razorpay webhook signatures and deduplicates repeated events with row locking.",
      },
      {
        id: "db",
        label: "MySQL Database",
        sublabel: "Flyway schema",
        x: 88,
        y: 50,
        latency: "ACID",
        protocol: "JDBC / JPA",
        details: "Stores users, refresh tokens, jobs, applications, ATS analyses, and payment ledger events.",
      },
    ],
    edges: [
      { from: "web", to: "auth", accent: true },
      { from: "web", to: "ats" },
      { from: "auth", to: "db" },
      { from: "auth", to: "pay", accent: true },
      { from: "pay", to: "db", accent: true },
      { from: "ats", to: "db", dashed: true },
    ],
  },
  "auto-sre": {
    slug: "auto-sre",
    title: "Dual-Plane Self-Healing Pipeline & Offline Docker Sandbox",
    summary: "Java manages durable incidents & dedup; Python runs the LangGraph patch loop.",
    nodes: [
      {
        id: "app",
        label: "Target Service",
        sublabel: "FastAPI app",
        x: 11,
        y: 28,
        latency: "4ms",
        protocol: "HTTP POST",
        details: "Middleware intercepts unhandled 500s non-blockingly and forwards stack traces to the control plane.",
      },
      {
        id: "cp",
        label: "Control Plane",
        sublabel: "Spring Boot 3.4",
        x: 37,
        y: 28,
        latency: "18ms dedup",
        protocol: "Java 21",
        details: "Computes SHA-256 over repo, exception, and top 3 frames to collapse duplicate crash storms.",
      },
      {
        id: "pg",
        label: "PostgreSQL 16",
        sublabel: "Audit & metrics",
        x: 37,
        y: 74,
        latency: "Flyway",
        protocol: "JDBC",
        details: "Tracks incident states, retry audit logs, Pass@1 / Pass@3, MTTR, and token usage.",
      },
      {
        id: "worker",
        label: "AI Worker",
        sublabel: "LangGraph loop",
        x: 64,
        y: 28,
        latency: "Max 3 tries",
        protocol: "Python 3.11",
        details: "Extracts AST + 1-hop context, generates unified diffs, and iterates using real pytest failures.",
      },
      {
        id: "sandbox",
        label: "Docker Sandbox",
        sublabel: "network=none",
        x: 64,
        y: 74,
        latency: "< 1s boot",
        protocol: "512MB / 1 CPU",
        details: "Air-gapped container with cap_drop=ALL, no-new-privileges, and a 30-second hard kill timeout.",
      },
      {
        id: "pr",
        label: "GitHub PR",
        sublabel: "Verified diff",
        x: 89,
        y: 28,
        latency: "PyGithub",
        protocol: "HTTPS API",
        details: "Blocks path traversal before git apply and opens PRs only after tests pass inside the sandbox.",
      },
    ],
    edges: [
      { from: "app", to: "cp", accent: true },
      { from: "cp", to: "pg" },
      { from: "cp", to: "worker", accent: true },
      { from: "worker", to: "sandbox", accent: true },
      { from: "sandbox", to: "worker", dashed: true },
      { from: "worker", to: "pr" },
    ],
  },
};
