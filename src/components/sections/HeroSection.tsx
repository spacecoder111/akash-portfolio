"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section className="mx-auto max-w-[1040px] px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
      <div className="max-w-[740px]">
        <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[54px] lg:text-[62px]">
          Akash Kumar builds AI applications and backend systems.
        </h1>

        <p className="mt-6 max-w-[600px] text-base leading-[1.7] text-ink-secondary sm:text-[18px]">
          Final-year Computer Science student at Parul University working with Python, Java, Spring Boot, and FastAPI. Currently building document intelligence pipelines, remote MCP servers, and sandboxed developer tooling.
        </p>

        <p className="mt-3 text-sm text-ink-muted">
          Vadodara, India — open to 2027 graduate roles and internships.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 rounded bg-accent-bg px-4 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
          >
            Selected work
            <ArrowDownRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            View résumé
          </button>

          <a
            href="/api/resume?variant=ai&download=1"
            className="px-2 py-1 text-sm text-ink-secondary underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            PDF ↓
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 text-sm text-ink-secondary">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-accent"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </section>
  );
}
