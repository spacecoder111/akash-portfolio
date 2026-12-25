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
  aura: {
    slug: "aura",
    title: "7-stage Corrective RAG & hybrid retrieval pipeline",
    summary: "BM25 + dense vector search fused via RRF, diversity re-ranking with MMR, and page-level OCR fallback.",
    nodes: [
      {
        id: "ui",
        label: "React client",
        sublabel: "Stream + traces",
        x: 11,
        y: 50,
        latency: "Streamed",
        protocol: "HTTPS",
        details: "Renders streamed answers alongside transparent execution traces and source citations.",
      },
      {
        id: "api",
        label: "FastAPI router",
        sublabel: "Intent analysis",
        x: 36,
        y: 26,
        latency: "Stage 1–2",
        protocol: "ASGI",
        details: "Separates general questions from document-grounded retrieval queries.",
      },
      {
        id: "ocr",
        label: "OCR fallback",
        sublabel: "Page-level check",
        x: 36,
        y: 74,
        latency: "Scanned only",
        protocol: "Tesseract",
        details: "Invoked only on pages lacking selectable text so native digital PDFs stay fast and clean.",
      },
      {
        id: "hybrid",
        label: "BM25 + Vector",
        sublabel: "RRF + MMR",
        x: 64,
        y: 26,
        latency: "Stage 3–5",
        protocol: "Hybrid",
        details: "Combines lexical BM25 and semantic embeddings using Reciprocal Rank Fusion and MMR.",
      },
      {
        id: "db",
        label: "SQLite + Chroma",
        sublabel: "Persistent index",
        x: 64,
        y: 74,
        latency: "Isolated",
        protocol: "Local store",
        details: "Stores chunks, workspace metadata, OCR artifacts, and vector embeddings.",
      },
      {
        id: "verify",
        label: "Citation verify",
        sublabel: "Grounding check",
        x: 89,
        y: 50,
        latency: "Stage 6–7",
        protocol: "Verified",
        details: "Verifies claims against retrieved passages and attaches page-level references.",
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
  "auto-sre": {
    slug: "auto-sre",
    title: "Incident lifecycle & isolated verification pipeline",
    summary: "Java manages durable incidents and deduplication; Python runs AST slicing, patch generation, and sandbox checks.",
    nodes: [
      {
        id: "app",
        label: "Application crash",
        sublabel: "FastAPI middleware",
        x: 11,
        y: 28,
        latency: "Non-blocking",
        protocol: "HTTP POST",
        details: "Intercepts unhandled 500 stack traces and emits normalized incident payloads.",
      },
      {
        id: "cp",
        label: "Control plane",
        sublabel: "Spring Boot 3.4",
        x: 37,
        y: 28,
        latency: "SHA-256 dedup",
        protocol: "Java 21",
        details: "Hashes repo, exception type, and top 3 normalized frames to collapse crash storms.",
      },
      {
        id: "pg",
        label: "PostgreSQL",
        sublabel: "Flyway schema",
        x: 37,
        y: 74,
        latency: "Audit log",
        protocol: "JDBC / JPA",
        details: "Persists incident states, retry history, and failed attempt diagnostics.",
      },
      {
        id: "worker",
        label: "AI worker",
        sublabel: "AST + LangGraph",
        x: 64,
        y: 28,
        latency: "Max 3 tries",
        protocol: "Python 3.11",
        details: "Slices enclosing function and 1-hop helpers, proposes a diff, and retries on pytest stderr.",
      },
      {
        id: "sandbox",
        label: "Docker sandbox",
        sublabel: "network=none",
        x: 64,
        y: 74,
        latency: "30s timeout",
        protocol: "512MB / 1 CPU",
        details: "Isolated container with cap_drop=ALL and no-new-privileges validating git apply + pytest.",
      },
      {
        id: "pr",
        label: "Pull request",
        sublabel: "PyGithub / dry-run",
        x: 89,
        y: 28,
        latency: "Tests green",
        protocol: "HTTPS API",
        details: "Rejects path traversal diffs and opens PRs only after regression tests pass.",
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
  "twiggy-genie": {
    slug: "twiggy-genie",
    title: "Remote MCP server & deterministic safety layer",
    summary: "All dietary, allergen, high-value, and prompt-injection checks run inside application code.",
    nodes: [
      {
        id: "client",
        label: "Web client",
        sublabel: "Chat + live cart",
        x: 13,
        y: 50,
        latency: "Streaming",
        protocol: "HTTPS",
        details: "Displays conversational ordering alongside visible tool calls and cart state.",
      },
      {
        id: "mcp",
        label: "Remote MCP",
        sublabel: "Typed tools /mcp",
        x: 42,
        y: 28,
        latency: "Authenticated",
        protocol: "MCP HTTP",
        details: "Typed schemas expose search, filtering, cart updates, and order placement.",
      },
      {
        id: "evals",
        label: "Eval suite",
        sublabel: "40 / 40 scenarios",
        x: 42,
        y: 74,
        latency: "0 violations",
        protocol: "Deterministic",
        details: "Validates policy behavior directly without depending on live LLM responses.",
      },
      {
        id: "guards",
        label: "Policy guards",
        sublabel: "App-layer rules",
        x: 70,
        y: 28,
        latency: "Pre-commit",
        protocol: "TypeScript",
        details: "Blocks allergen conflicts, dietary mismatches, prompt injections, and high-value carts.",
      },
      {
        id: "catalog",
        label: "Menu catalog",
        sublabel: "3,000 dishes",
        x: 89,
        y: 50,
        latency: "6 cities",
        protocol: "Node.js",
        details: "Structured restaurant and dish data with dietary and allergen attributes.",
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
    title: "Authentication, ATS parsing & webhook idempotency",
    summary: "Security-first Spring Boot and MySQL backend with constant-time HMAC verification and row locking.",
    nodes: [
      {
        id: "web",
        label: "React client",
        sublabel: "In-memory JWT",
        x: 12,
        y: 50,
        latency: "SPA",
        protocol: "HttpOnly cookie",
        details: "Keeps short-lived access tokens in memory; refresh tokens rotate inside HttpOnly cookies.",
      },
      {
        id: "auth",
        label: "Spring Security",
        sublabel: "RBAC + OTP",
        x: 38,
        y: 26,
        latency: "Rate limited",
        protocol: "Filter chain",
        details: "Validates JWTs, rotates refresh tokens with reuse detection, and verifies hashed email OTPs.",
      },
      {
        id: "ats",
        label: "ATS analyzer",
        sublabel: "TF-IDF + PDFBox",
        x: 38,
        y: 74,
        latency: "Deterministic",
        protocol: "REST API",
        details: "Verifies %PDF- magic bytes, extracts text, and scores keyword alignment predictably.",
      },
      {
        id: "pay",
        label: "Razorpay hook",
        sublabel: "HMAC-SHA256",
        x: 68,
        y: 26,
        latency: "Idempotent",
        protocol: "Webhook POST",
        details: "Constant-time signature check plus event deduplication and pessimistic row locking.",
      },
      {
        id: "db",
        label: "MySQL schema",
        sublabel: "Flyway migrated",
        x: 88,
        y: 50,
        latency: "ACID",
        protocol: "JDBC / JPA",
        details: "Persists accounts, refresh tokens, jobs, applications, ATS results, and webhook events.",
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
};
