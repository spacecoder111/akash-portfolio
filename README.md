# Akash Kumar — Personal Portfolio

![CI](https://github.com/spacecoder111/akash-portfolio/actions/workflows/ci.yml/badge.svg)

Personal engineering portfolio for **Akash Kumar** — AI and Backend Engineer (B.Tech CSE, Parul University, 2027).

Live site: **[https://meetakash-ai.vercel.app](https://meetakash-ai.vercel.app)**

## Architecture

```mermaid
flowchart LR
  Visitor["Visitor Browser"] --> Next["Next.js 15 App Router (Vercel)"]
  Next --> Static["SSG Pages: /, /projects/*, /writing/*, /playground"]
  Next --> OG["/og — Dynamic Open Graph Card"]
  Next --> API["API Routes: /api/ask, /api/contact, /api/resume, /api/guestbook, /api/metrics"]
  API --> PG["PostgreSQL (Prisma ORM)"]
  API --> Gemini["Gemini 2.5 Flash (optional, cached + local fallback)"]
  API --> Resend["Resend / Webhook (optional, status persisted)"]
```

## Routes

- `/` — Editorial homepage (intro, interactive AURA PDF walkthrough, outcome-led case studies with explicit trade-offs, about & tools, engineering journal preview, credentials)
- `/projects/[slug]` — Shareable case studies (`aura`, `auto-sre`, `twiggy-genie`, `jobconnect`) with architecture diagrams (vertical on mobile, SVG on desktop), **"Why I wouldn't build it this way again"**, local sandbox trace for Auto-SRE, and implementation excerpts
- `/writing` & `/writing/[slug]` — Engineering notes with before/after architecture flow diagrams
- `/playground` — Four algorithmic games (Chess vs Minimax AI, 2048, Memory Match, Tic-Tac-Toe), dynamically loaded on demand
- `/og` — Dynamic `1200x630` Open Graph social preview card

## API Routes

- `POST /api/contact` — Zod-validated inquiries (including `INTERNSHIP`), honeypot + IP rate limit, persists to PostgreSQL via Prisma, awaits Resend/webhook HTTP response and saves `notificationStatus`, returns `503` honestly when DB is unavailable
- `POST /api/ask` — Portfolio Q&A (`intent: "ask"`) with IP rate limiting, prompt-injection guard, 10-minute response cache, configurable `GEMINI_MODEL` (default `gemini-2.5-flash`), honest mode badge (`gemini` vs `local-search`), clickable source links, and evidence-based role matcher (`intent: "match"`) with no arbitrary percentages
- `GET /api/resume?variant=ai|sde|backend[&download=1]` — Intentionally generates clean 1-page PDFs with clickable URI annotations dynamically (with `Cache-Control` CDN headers) so resume copy stays in sync with portfolio data. Optionally drop static PDFs into `public/resume-ai.pdf`, `public/resume-sde.pdf`, or `public/resume-backend.pdf` to override
- `POST /api/metrics` — Event recorder only (rate-limited + origin-checked; no fabricated public counters)
- `GET/POST /api/guestbook` — Moderated entries (`approved: false` by default), rate-limited, returns `503` when DB is unavailable

## Environment Variables

See [`.env.example`](.env.example) for exact defaults:

| Variable | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | For writes | PostgreSQL connection string (Neon / Supabase). Run `npx prisma db push` once connected |
| `NEXT_PUBLIC_SITE_URL` | Optional | Defaults to `https://meetakash-ai.vercel.app` |
| `GEMINI_API_KEY` | Optional | Enables live Gemini answers in `/api/ask` (falls back transparently to local search) |
| `GEMINI_MODEL` | Optional | Defaults to `gemini-2.5-flash` |
| `RESEND_API_KEY` | Optional | Sends email notifications on contact form submission |
| `RESEND_FROM_EMAIL` | Optional | Verified sender address for Resend |
| `CONTACT_NOTIFY_EMAIL` | Optional | Destination inbox for inquiries |
| `CONTACT_WEBHOOK_URL` | Optional | Slack / Discord / custom webhook fallback |
| `RATE_LIMIT_SALT` | Recommended | Salt used to hash IPs for privacy-preserving rate limits |

## Local Development & Verification

```bash
npm install
cp .env.example .env
npx prisma generate
npm run dev
```

```bash
npm run typecheck
npm test
npm run build
```

## License

[MIT](LICENSE)
