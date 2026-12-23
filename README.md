# Akash Kumar — AI & Full-Stack Software Engineer Portfolio

Personal portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Three Fiber / Three.js**, **Framer Motion**, **Lenis**, and **Prisma ORM**.

## Highlights
- **Light / Dark Mode** with persistent theme toggle (`localStorage`) and zero-flash startup script
- **Interactive 3D Project Stack** (`OrbitControls` + drag-to-spin 360° CSS 3D fallback so it works smoothly on every device)
- **Unified Projects Showcase** featuring:
  - **AURA** — Agentic RAG Research Assistant ([Live](https://aura-agentic-rag-production.up.railway.app))
  - **Twiggy Genie** — Food Ordering AI Agent & Remote MCP Server ([Live](https://twiggy-genie-production-6effde9e.up.railway.app/))
  - **JobConnect** — Full-Stack Job Portal & ATS Resume Optimizer ([Live](https://jobconnect-jade.vercel.app))
  - **Auto-SRE** — Autonomous Self-Healing Production Engineer (*In progress*, [GitHub](https://github.com/spacecoder111/auto-sre))
- **Exact 3-Variant Resume Viewer** (`AI Engineer`, `Full-Stack Developer`, `GenAI / LLM Engineer`) with inline PDF preview (`/api/resume?variant=ai|fullstack|genai`). Drop your original PDF into `public/resume.pdf` (or `public/resume-ai.pdf`, etc.) to serve the untouched file directly.
- **Hire Me Direct Contact Hub** — WhatsApp, LinkedIn, Phone call/copy, Email/copy, GitHub, and Prisma-backed inquiry form
- **Ask My Resume AI Twin** (`/api/ask`) — grounded strictly in resume & project details (works offline out of the box; upgrades automatically when `GEMINI_API_KEY` is set)
- **Playable Mind Games Arcade** — Chess vs Minimax AI (with checkmate, stalemate, insufficient material draw, undo, and promotion), 2048, Tech Stack Memory Match, and unbeatable Tic-Tac-Toe
- **Guestbook & Telemetry** (`/api/guestbook`, `/api/metrics`)

## Local Development

```bash
npm install --legacy-peer-deps
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Deploy

### Option A: Vercel (Fastest)
1. Push this repo to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Add environment variables from `.env.example` (`NEXT_PUBLIC_*`, optional `GEMINI_API_KEY`, `RESEND_API_KEY`, `CONTACT_WEBHOOK_URL`).
4. For persistent database writes on serverless Vercel, switch `prisma/schema.prisma` from `provider = "sqlite"` to `provider = "postgresql"` and set `DATABASE_URL` (e.g., Neon or Supabase).

### Option B: Railway
1. Push this repo to GitHub.
2. Create a new Railway project from your GitHub repo.
3. Add a PostgreSQL service (or attach a persistent volume for SQLite) and set `DATABASE_URL` + optional API keys from `.env.example`.
4. Railway builds and runs `npm run build` / `npm run start` automatically.
