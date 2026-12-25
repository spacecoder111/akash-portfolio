# Akash Kumar — Personal Portfolio

Personal engineering portfolio for **Akash Kumar** (AI and Backend Engineer, B.Tech CSE, Parul University).

Live site: [https://meetakash-ai.vercel.app](https://meetakash-ai.vercel.app)

## Structure

- `/` — Editorial homepage (intro, interactive AURA walkthrough, selected case studies, about & tools, engineering journal preview, education & credentials)
- `/projects/[slug]` — Shareable case studies (`aura`, `auto-sre`, `twiggy-genie`, `jobconnect`) with architecture diagrams (vertical on mobile, interactive SVG on desktop) and implementation excerpts
- `/writing` & `/writing/[slug]` — Engineering notes from real bugs and trade-offs
- `/playground` — Four small algorithmic games (Chess vs Minimax AI, 2048, Memory Match, Tic-Tac-Toe), dynamically loaded on demand

## API Routes

- `POST /api/contact` — Validates inquiries with Zod (including `INTERNSHIP`), persists to PostgreSQL via Prisma, awaits email/webhook HTTP status and records `notificationStatus`, returns `503` honestly if storage is unavailable
- `POST /api/ask` — Portfolio Q&A (`intent: "ask"`) using configurable `GEMINI_MODEL` (default `gemini-2.5-flash`) with transparent local-search fallback and clickable source links, plus evidence-based role matching (`intent: "match"`) with no arbitrary percentages
- `GET /api/resume?variant=ai|sde|backend[&download=1]` — Serves `public/resume-*.pdf` if present, or generates a clean PDF with real clickable URI annotations
- `POST /api/metrics` — Event recorder only (no public fabricated counters)
- `GET/POST /api/guestbook` — Moderated entries (`approved: false` by default), returns `503` when DB is unavailable

## Local Development

```bash
npm install
cp .env.example .env
npx prisma generate
npm run dev
```

## Verification

```bash
npm run typecheck
npm test
npm run build
```

## Production Notes (Vercel)

Set these environment variables in Vercel Project Settings:
- `DATABASE_URL` — PostgreSQL connection string (e.g., Neon or Supabase). Run `npx prisma db push` after connecting.
- `GEMINI_API_KEY` (optional) & `GEMINI_MODEL` (default `gemini-2.5-flash`)
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_NOTIFY_EMAIL` (optional, for email notifications on contact form submission)
