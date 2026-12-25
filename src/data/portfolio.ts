export interface ProjectMetric {
  label: string;
  value: string;
  context?: string;
}

export interface ProjectItem {
  slug: "aura" | "auto-sre" | "twiggy-genie" | "jobconnect";
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  status: "Deployed" | "In development";
  year: string;
  role: string;
  tagline: string;
  problem: string;
  approach: string;
  hardDecision: string;
  rethink: string;
  tradeoffQuote: string;
  improveNext: string;
  outcome: string;
  outcomeLine: string;
  hostNote?: string;
  localTrace?: { label: string; commands: string };
  highlights: string[];
  metrics: ProjectMetric[];
  stack: string[];
  repoUrl: string;
  liveUrl: string | null;
  screenshot?: { src: string; alt: string; caption: string };
  snippet: {
    file: string;
    endpoint: string;
    code: string;
    notes: string[];
  };
}

export interface SkillGroup {
  label: string;
  context: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  projectSlug: "aura" | "twiggy-genie" | "jobconnect" | "auto-sre";
  comparison?: {
    beforeLabel: string;
    beforeSteps: string[];
    afterLabel: string;
    afterSteps: string[];
  };
  sections: {
    heading: string;
    body: string[];
    code?: { file: string; content: string };
  }[];
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://meetakash-ai.vercel.app";

export const PROFILE = {
  name: "Akash",
  fullName: "Akash Kumar",
  role: "AI and Backend Engineer",
  headline: "I build software that makes AI useful.",
  intro:
    "I'm a final-year Computer Science student at Parul University. I work on AI agents, document intelligence, and backend systems using Python and Java.",
  availability: "Based in Vadodara, India. Available for 2027 graduate roles and internships.",
  location: "Vadodara, Gujarat, India",
  email: process.env.NEXT_PUBLIC_EMAIL || "akash319799@gmail.com",
  phone: process.env.NEXT_PUBLIC_PHONE || "+91-9142524773",
  whatsapp:
    "https://wa.me/919142524773?text=" +
    encodeURIComponent("Hi Akash, I reviewed your portfolio and would like to connect."),
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/spacecoder111",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "https://www.linkedin.com/in/akash-kumar-067782291/",
  cpNote:
    "800+ problems solved across LeetCode, Codeforces, CodeChef, HackerRank, InterviewBit, and SPOJ.",
};

export const EDUCATION = {
  school: "Parul University",
  degree: "Bachelor of Technology, Computer Science & Engineering",
  location: "Vadodara, Gujarat",
  period: "Jul 2023 – Present (Expected 2027)",
  cgpa: "7.9 / 10.0",
};

export const ABOUT_PARAGRAPHS = [
  "I'm Akash, a Computer Science student from Parul University in Vadodara.",
  "I started with Java and competitive programming, which taught me how to break difficult problems into smaller pieces. Over time, I became more interested in building complete applications and seeing what breaks when real users touch them.",
  "While building AURA, I ran into how something as ordinary as a scanned PDF could quietly break an entire retrieval pipeline. Tracking down and solving failures like that is what pushed me toward AI engineering and backend reliability.",
  "These days, I'm focused on agentic workflows, evaluation harnesses, and backend systems that stay predictable under edge cases.",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "aura",
    index: "01",
    title: "AURA",
    shortTitle: "AURA",
    category: "Document Intelligence & RAG",
    status: "Deployed",
    year: "2026",
    role: "Creator & Full-Stack AI Engineer",
    tagline: "Ask questions about documents, even when they're scanned.",
    problem:
      "Standard vector-only RAG pipelines quietly fail on exact identifiers, tables, and scanned PDFs — often citing passages that don't actually support the answer.",
    approach:
      "I built AURA with a 7-stage Corrective RAG pipeline spanning intent routing, hybrid BM25 + dense vector retrieval fused with Reciprocal Rank Fusion (RRF), MMR diversity re-ranking, page-level OCR fallback for scanned PDFs, and streamed execution traces.",
    hardDecision:
      "Keeping OCR isolated at the page level rather than running it blindly across every PDF. Native-text pages stay fast and clean, while scanned pages automatically fall back to Tesseract extraction.",
    rethink:
      "For v1 I paired SQLite with local ChromaDB so the entire app fits inside one Docker image with zero external dependencies. If I built it for multi-tenant teams again, I'd start on PostgreSQL + pgvector so metadata filtering, workspace isolation, and backups live in one transactional store.",
    tradeoffQuote: "Trade-off: SQLite + ChromaDB for single-container v1 instead of Postgres + pgvector.",
    improveNext:
      "Publish reproducible scores from the built-in 6-case evaluation suite (Recall@5, citation accuracy, and P50/P95 latency comparing hybrid vs vector-only search) once the benchmark dataset is frozen.",
    outcome:
      "23 automated pytest tests running in GitHub Actions CI, with frontend and backend packaged inside a single Docker image.",
    outcomeLine: "23 automated pytest tests · 7-stage Corrective RAG · BM25 + RRF",
    hostNote: "Hosted on Railway — first request may take a few seconds if the container wakes from sleep.",
    highlights: [
      "Hybrid BM25 and vector search fused via Reciprocal Rank Fusion (RRF) with MMR re-ranking.",
      "7-stage Corrective RAG pipeline from intent analysis through citation verification.",
      "Page-level OCR fallback for scanned PDFs with streamed answers and execution traces.",
      "23 pytest tests, GitHub Actions CI, and unified Docker container deployment.",
    ],
    metrics: [
      { label: "Pipeline", value: "7 stages", context: "Intent routing to citation verification" },
      { label: "Tests", value: "23 pytest", context: "Automated in GitHub Actions CI" },
      { label: "Retrieval", value: "BM25 + RRF", context: "Hybrid lexical and semantic search" },
      { label: "Status", value: "Deployed", context: "Running on Railway" },
    ],
    stack: ["Python", "FastAPI", "React", "SQLite", "ChromaDB", "LangGraph", "OCR"],
    repoUrl: "https://github.com/spacecoder111/aura-agentic-rag",
    liveUrl:
      process.env.NEXT_PUBLIC_AURA_LIVE_URL ||
      "https://aura-agentic-rag-production.up.railway.app",
    screenshot: {
      src: "/projects/aura.png",
      alt: "AURA Assistant workspace showing document upload dropzone, Tesseract OCR indicator, and KB/General mode toggle",
      caption: "Live app screenshot — Aura Assistant (Railway)",
    },
    snippet: {
      file: "graph/workflow.py",
      endpoint: "POST /api/chat",
      code: `intent = self.router.route(query, has_documents=bool(workspace_path))

graph.add_conditional_edges("route", self.route_edge, {
    "general": "generate_general",   # skip retrieval when unnecessary
    "document": "retrieve",          # hybrid BM25 + vector + RRF + MMR
})`,
      notes: [
        "Execution traces stream alongside tokens so users can inspect what was retrieved.",
        "Page-level OCR only triggers when a PDF page lacks selectable embedded text.",
        "Benchmark suite UI is built in; reproducible metric runs will be published next.",
      ],
    },
  },
  {
    slug: "auto-sre",
    index: "02",
    title: "Auto-SRE",
    shortTitle: "Auto-SRE",
    category: "Backend Reliability & AI Agents",
    status: "In development",
    year: "2026",
    role: "Creator & Systems Architect",
    tagline: "Autonomous incident detection, isolated patch verification, and PR generation.",
    problem:
      "Letting an AI coding agent run unverified patches on a host machine risks secret leakage, runaway loops during crash storms, and broken pull requests.",
    approach:
      "I separated the system into two planes: a Java 21 / Spring Boot 3.4 control plane that deduplicates crash storms using SHA-256 hashes over normalized stack frames, and a Python 3.11 / LangGraph worker that slices AST context, proposes unified diffs, and verifies patches inside an air-gapped Docker container.",
    hardDecision:
      "Choosing deterministic AST slicing over vector search for crash context. When a stack trace already names the exact function, pulling the enclosing definition and 1-hop helpers cuts prompt noise and reduces hallucinated imports.",
    rethink:
      "Running separate Java Spring Boot and Python FastAPI services teaches clean control-plane boundaries, but adds deployment friction for an indie prototype. For a solo v1, I'd collapse ingestion into a single worker queue until incident volume genuinely justifies two runtimes.",
    tradeoffQuote: "Trade-off: Split Java + Python planes over a single service for cleaner isolation.",
    improveNext:
      "Complete live end-to-end benchmark runs against the 6 seeded crash scenarios and record a 30-second video walkthrough showing stack trace to verified PR.",
    outcome:
      "Implemented architecture across control plane, AST slicer, Docker sandbox (network=none, 512MB RAM, 1 CPU, cap_drop=ALL), and 6-bug evaluation harness. Running locally via Docker.",
    outcomeLine: "SHA-256 crash dedup · AST slicer · Air-gapped Docker sandbox",
    localTrace: {
      label: "Local workflow format (Docker sandbox)",
      commands: `$ POST /api/v1/incidents  [KeyError: 'discount_rate']
  -> sig = sha256("repo|KeyError|billing.py:apply_tax")
  -> duplicate events collapsed (200 OK · 1 active incident)

$ worker: ast_slicer.extract("billing.py", line=42, depth=1)
  -> pulled apply_tax() + 1-hop helper lookup_rate()

$ sandbox: docker run --network=none --memory=512m --cpus=1 --cap-drop=ALL
  -> git apply patch.diff (path-traversal check passed)
  -> pytest tests/test_billing.py  [exit 0]
  -> DRY_RUN_PR=true  diff ready for review`,
    },
    highlights: [
      "SHA-256 crash-storm deduplication collapses repeated 500s into one tracked incident.",
      "AST slicer pulls enclosing functions and 1-hop helpers instead of noisy vector RAG.",
      "Planned/local air-gapped Docker sandbox with network disabled, 512MB cap, and 30s timeout.",
      "Path-traversal validation blocks unsafe diffs before git apply runs.",
    ],
    metrics: [
      { label: "Status", value: "In progress", context: "Not yet deployed publicly" },
      { label: "Max retries", value: "3 loops", context: "Bounded LangGraph feedback cycle" },
      { label: "Eval suite", value: "6 scenarios", context: "Seeded bugs awaiting live run" },
      { label: "Isolation", value: "No network", context: "512MB RAM · 1 CPU · cap_drop=ALL" },
    ],
    stack: ["Java 21", "Spring Boot", "Python", "FastAPI", "LangGraph", "Docker", "PostgreSQL"],
    repoUrl: "https://github.com/spacecoder111/auto-sre",
    liveUrl: null,
    snippet: {
      file: "DeduplicationService.java",
      endpoint: "POST /api/v1/incidents",
      code: `String sig = sha256(repoUrl + "|" + excType + "|" + top3NormalizedFrames);

return repo.findBySignature(sig)
  .map(inc -> IncidentResponse.deduplicated(inc)) // 200 OK
  .orElseGet(() -> dispatchWorker(persistPending(req, sig))); // 202`,
      notes: [
        "Separates durable JVM state & Flyway migrations from Python AST/LLM tooling.",
        "Implemented locally; live benchmark metrics will be published after full Docker eval runs.",
        "DRY_RUN_PR mode allows testing without live GitHub credentials.",
      ],
    },
  },
  {
    slug: "twiggy-genie",
    index: "03",
    title: "Twiggy Genie",
    shortTitle: "Twiggy Genie",
    category: "Remote MCP Server & Safety",
    status: "Deployed",
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    tagline: "Conversational food ordering powered by typed MCP tools and deterministic guardrails.",
    problem:
      "Relying only on system prompts to enforce dietary restrictions, allergen exclusions, or budget caps fails as soon as a user phrases a tricky request or attempts prompt injection.",
    approach:
      "I built a remote Model Context Protocol (MCP) server in TypeScript and Node.js exposing typed, authenticated ordering tools across 3,000 dishes in 6 Indian cities. Every safety check runs inside deterministic application code before mutating cart state.",
    hardDecision:
      "Decoupling policy validation completely from the LLM layer. Even if a model suggests an unsafe item, the cart mutation handler blocks allergen conflicts, dietary mismatches, and unconfirmed high-value orders.",
    rethink:
      "Keeping the 3,000-dish catalog inside an in-memory TypeScript store keeps latency near zero and demos simple, but prevents concurrent inventory updates or full-text typo tolerance. Next time I'd back catalog queries with SQLite FTS5 or Postgres right from the start.",
    tradeoffQuote: "Trade-off: Deterministic policy engine in TS instead of prompt-only safety rules.",
    improveNext:
      "Add real user session persistence and expand multi-turn evaluation scenarios beyond the initial 40 intents.",
    outcome:
      "40/40 deterministic evaluation scenarios passed with zero constraint violations in the non-LLM engine.",
    outcomeLine: "40/40 deterministic scenarios · 0 violations · 3,000 dishes",
    hostNote: "Hosted on Railway — allow a few seconds on first load if the service is waking up.",
    highlights: [
      "40/40 deterministic evaluation scenarios passed with zero constraint violations.",
      "Remote MCP server with typed, authenticated tools across 3,000 dishes in 6 Indian cities.",
      "Application-layer guards for allergens, diet, high-value orders, and prompt injection.",
      "React web agent with streaming tool-call visibility and live cart state.",
    ],
    metrics: [
      { label: "Evaluation", value: "40 / 40", context: "Deterministic scenarios passed" },
      { label: "Catalog", value: "3,000 dishes", context: "Across 6 Indian cities" },
      { label: "Violations", value: "Zero", context: "In the non-LLM policy engine" },
      { label: "Protocol", value: "Remote MCP", context: "Typed, authenticated HTTP tools" },
    ],
    stack: ["TypeScript", "Node.js", "React", "MCP", "REST APIs"],
    repoUrl: "https://github.com/spacecoder111/twiggy-genie",
    liveUrl:
      process.env.NEXT_PUBLIC_TWIGGY_LIVE_URL ||
      "https://twiggy-genie-production-6effde9e.up.railway.app/",
    screenshot: {
      src: "/projects/twiggy-genie.png",
      alt: "Twiggy Genie restaurants catalog showing Bengaluru dietary filters, cuisine tags, ETAs, and diet-fit dish counts",
      caption: "Live app screenshot — Twiggy Genie catalog (Railway)",
    },
    snippet: {
      file: "guardrails/orderPolicy.ts",
      endpoint: "POST /mcp",
      code: `export function validateCartAction(user: UserPrefs, dish: Dish, total: number) {
  if (hasAllergenConflict(user.allergens, dish.allergens)) {
    return { allowed: false, reason: "ALLERGEN_CONFLICT" };
  }
  if (user.diet === "veg" && !dish.isVeg) {
    return { allowed: false, reason: "DIETARY_MISMATCH" };
  }
  if (total + dish.price > user.highValueThreshold) {
    return { allowed: false, reason: "REQUIRES_EXPLICIT_CONFIRM" };
  }
  return { allowed: true };
}`,
      notes: [
        "Typed MCP schemas reject malformed tool arguments before reaching business logic.",
        "40-scenario evaluation suite runs deterministically without calling any LLM API.",
        "Built end-to-end with TypeScript, Node.js, and React.",
      ],
    },
  },
  {
    slug: "jobconnect",
    index: "04",
    title: "JobConnect",
    shortTitle: "JobConnect",
    category: "Java Backend & Full-Stack SaaS",
    status: "Deployed",
    year: "2026",
    role: "Sole Developer",
    tagline: "Job portal and ATS résumé analyzer built around production auth and webhook hygiene.",
    problem:
      "Many full-stack student projects store JWTs in localStorage, skip OTP hashing, and trust payment webhooks without verifying signatures or idempotency.",
    approach:
      "Built with Java, Spring Boot, MySQL (Flyway-migrated), and React. Implements short-lived in-memory access tokens paired with rotating HttpOnly refresh cookies, hashed email OTP verification, RBAC, rate limiting, a TF-IDF PDF résumé analyzer, and constant-time Razorpay HMAC webhook handling with row locking.",
    hardDecision:
      "Keeping the ATS analyzer deterministic using Java TF-IDF and Apache PDFBox rather than forcing an LLM call on every upload. Scans stay fast, predictable, and work with zero API spend.",
    rethink:
      "TF-IDF handles keyword overlap reliably with zero cost, yet misses semantic synonyms (e.g., 'Postgres' vs 'relational database'). If I revisit this, I'd keep TF-IDF as the baseline score and add optional opt-in embedding similarity rather than replacing it blindly.",
    tradeoffQuote: "Trade-off: Zero-cost Java TF-IDF ATS scoring over per-upload LLM calls.",
    improveNext:
      "Add OpenAPI schema documentation previews and expand automated Spring MockMvc integration tests around token rotation edge cases.",
    outcome:
      "Deployed end-to-end with Vercel frontend, Dockerized Spring Boot backend, and MySQL-compatible cloud database.",
    outcomeLine: "JWT + rotating refresh cookies · Idempotent Razorpay webhooks · TF-IDF ATS",
    highlights: [
      "JWT auth with rotating refresh tokens, hashed email OTP, RBAC, and IP rate limiting.",
      "TF-IDF résumé analyzer using Apache PDFBox extraction and OpenPDF exports.",
      "Razorpay payments with constant-time HMAC signature checks and idempotent webhooks.",
      "Flyway-versioned MySQL schema with clean React frontend.",
    ],
    metrics: [
      { label: "Auth", value: "JWT + OTP", context: "Rotating HttpOnly refresh cookies" },
      { label: "Payments", value: "Idempotent", context: "HMAC-SHA256 + row locking" },
      { label: "ATS Engine", value: "TF-IDF", context: "Apache PDFBox extraction" },
      { label: "Status", value: "Deployed", context: "Live on Vercel" },
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL", "Flyway", "JWT", "Razorpay"],
    repoUrl: "https://github.com/spacecoder111/jobconnect",
    liveUrl:
      process.env.NEXT_PUBLIC_JOBCONNECT_LIVE_URL ||
      "https://jobconnect-jade.vercel.app",
    screenshot: {
      src: "/projects/jobconnect.png",
      alt: "JobConnect landing page showing ATS resume scoring, live job feed, and career SaaS features",
      caption: "Live app screenshot — JobConnect (Vercel)",
    },
    snippet: {
      file: "RazorpayWebhookController.java",
      endpoint: "POST /api/webhooks/razorpay",
      code: `boolean valid = MessageDigest.isEqual(expectedHmac, receivedHmac);
if (!valid) throw new InvalidSignatureException();

if (webhookRepo.existsByEventId(eventId)) return ResponseEntity.ok("duplicate");
paymentRepo.lockByOrderId(orderId).markCaptured();`,
      notes: [
        "Email OTPs are hashed with SHA-256 + pepper with expiry and attempt caps.",
        "Pessimistic row locks prevent double-processing when Razorpay retries webhooks.",
        "Magic-byte verification checks uploaded files begin with %PDF- before parsing.",
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "AI & Retrieval",
    context: "Used in AURA, Twiggy Genie, and Auto-SRE",
    items: ["RAG", "LangGraph", "LangChain", "MCP", "Gemini", "Embeddings", "OCR"],
  },
  {
    label: "Backend & APIs",
    context: "Used in JobConnect, AURA, and Auto-SRE",
    items: ["Java", "Spring Boot", "Python", "FastAPI", "Node.js", "TypeScript", "REST APIs"],
  },
  {
    label: "Data & Infrastructure",
    context: "Migrations, containers, and CI",
    items: ["PostgreSQL", "MySQL", "SQLite", "ChromaDB", "Docker", "GitHub Actions"],
  },
  {
    label: "Frontend & Testing",
    context: "UI layers and automated verification",
    items: ["React", "Next.js", "Tailwind CSS", "pytest", "JUnit", "Mockito"],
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

export const CODING_PROFILES = [
  { label: "GitHub", href: "https://github.com/spacecoder111", handle: "@spacecoder111" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/akash-kumar-067782291/", handle: "akash-kumar" },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "why-my-rag-pipeline-failed-on-scanned-pdfs",
    title: "Why my RAG pipeline failed on scanned PDFs",
    subtitle: "What broke when I fed real textbooks into AURA, and why page-level OCR fallback fixed it without slowing down native PDFs.",
    date: "2026",
    readTime: "4 min read",
    projectSlug: "aura",
    comparison: {
      beforeLabel: "Before (blind extraction)",
      beforeSteps: ["Uploaded PDF", "Native text parser", "Empty string on scan", "Garbage chunks indexed", "Unreliable citation"],
      afterLabel: "After (page-level fallback)",
      afterSteps: ["Uploaded PDF", "Per-page text check", "Clean -> native | Scan -> OCR", "BM25 + vector + RRF + MMR", "Verified page citation"],
    },
    sections: [
      {
        heading: "What failed",
        body: [
          "The first version of AURA assumed every uploaded PDF contained selectable embedded text. On clean technical papers it worked fine. The moment I dropped in a scanned book chapter, text extraction returned near-empty strings, chunking silently indexed garbage, and the LLM confidently answered from unrelated pages.",
        ],
      },
      {
        heading: "The trade-off",
        body: [
          "Running Tesseract OCR on every page solved accuracy, but made 100-page digital PDFs painfully slow and degraded clean typography. Instead, I moved OCR into a page-level fallback service that checks whether a page actually lacks usable text before invoking Tesseract, writing isolated artifacts (pages.json and text.txt) per document.",
        ],
        code: {
          file: "ocr_pipeline.txt",
          content: `uploaded.pdf
  -> page text check
     - has text?  -> keep native extraction
     - scanned?   -> Tesseract OCR -> workspace/ocr/<doc>/pages.json
  -> chunking -> BM25 + dense vector index -> RRF -> MMR`,
        },
      },
      {
        heading: "What I would improve next",
        body: [
          "Hybrid BM25 + vector retrieval with RRF fixed exact-identifier misses too, but the next real step is publishing reproducible Recall@5 and citation accuracy numbers from AURA's 6-case benchmark suite instead of relying on spot checks.",
        ],
      },
    ],
  },
  {
    slug: "why-ai-agents-need-application-layer-guardrails",
    title: "Why AI agents need application-layer guardrails",
    subtitle: "Lessons from building Twiggy Genie's remote MCP server across 3,000 dishes without trusting system prompts for safety.",
    date: "2026",
    readTime: "4 min read",
    projectSlug: "twiggy-genie",
    comparison: {
      beforeLabel: "Before (prompt-only rules)",
      beforeSteps: ["User prompt", "LLM system prompt", "Indirect prompt injection", "Unsafe dish added to cart"],
      afterLabel: "After (application guardrail)",
      afterSteps: ["User prompt", "Typed MCP tool call", "Deterministic TS policy check", "Blocked or explicitly confirmed"],
    },
    sections: [
      {
        heading: "The prompt-only trap",
        body: [
          "When building a conversational ordering agent, it is tempting to write 'never add dishes containing peanuts' in a system prompt and call it done. During testing, subtle phrasing and indirect prompt injection inside queries made prompt-only rules unreliable.",
        ],
      },
      {
        heading: "Enforcing invariants in TypeScript",
        body: [
          "In Twiggy Genie, the remote MCP server validates every cart mutation in deterministic application code before changing state. Allergen conflicts, dietary mismatches, and high-value order confirmations are enforced independently of which model generates the tool call.",
        ],
        code: {
          file: "guardrails/orderPolicy.ts",
          content: `if (hasAllergenConflict(user.allergens, dish.allergens)) {
  return { allowed: false, reason: "ALLERGEN_CONFLICT" };
}
if (total + dish.price > user.highValueThreshold) {
  return { allowed: false, reason: "REQUIRES_EXPLICIT_CONFIRM" };
}`,
        },
      },
      {
        heading: "Verification",
        body: [
          "Because policy logic is deterministic, I was able to test it directly against 40 evaluation intents with zero constraint violations in the non-LLM engine — fast, cheap, and repeatable in CI.",
        ],
      },
    ],
  },
  {
    slug: "preventing-duplicate-payment-processing",
    title: "How I prevented duplicate payment processing in JobConnect",
    subtitle: "Handling Razorpay webhook retries safely with constant-time HMAC checks, event deduplication, and pessimistic row locks.",
    date: "2026",
    readTime: "3 min read",
    projectSlug: "jobconnect",
    comparison: {
      beforeLabel: "Before (naive webhook)",
      beforeSteps: ["Razorpay retry arrives", "No event deduplication", "Concurrent update race", "Duplicate capture risk"],
      afterLabel: "After (3-layer protection)",
      afterSteps: ["Constant-time HMAC check", "webhook_events lookup", "Pessimistic row lock", "Single idempotent capture"],
    },
    sections: [
      {
        heading: "Webhooks retry by design",
        body: [
          "Payment providers guarantee at-least-once delivery. If a webhook endpoint responds slowly or restarts mid-request, the same payment.captured event can arrive twice — sometimes concurrently.",
        ],
      },
      {
        heading: "Three layers of protection",
        body: [
          "In JobConnect's Spring Boot backend, webhook handlers check the HMAC-SHA256 signature using constant-time MessageDigest.isEqual, check a persisted webhook_events table for previously processed event IDs, and acquire a pessimistic lock on the order row before marking it captured.",
        ],
        code: {
          file: "RazorpayWebhookController.java",
          content: `boolean valid = MessageDigest.isEqual(expectedHmac, receivedHmac);
if (!valid) throw new InvalidSignatureException();

if (webhookRepo.existsByEventId(eventId)) {
  return ResponseEntity.ok("duplicate");
}
paymentRepo.lockByOrderId(orderId).markCaptured();`,
        },
      },
      {
        heading: "Remaining limitations",
        body: [
          "Next, I want to add automated concurrency integration tests using Testcontainers MySQL so duplicate simultaneous deliveries are exercised continuously in CI.",
        ],
      },
    ],
  },
];
