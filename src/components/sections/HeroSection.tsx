"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { AuraMiniDemo } from "@/components/ui/AuraMiniDemo";

export function HeroSection({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Editorial Introduction */}
        <div className="min-w-0 lg:col-span-7">
          <p className="font-tech text-xs text-accent">
            Hi, I&apos;m {PROFILE.name}.
          </p>

          <h1 className="mt-4 text-[40px] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[62px] lg:text-[72px]">
            I build software{" "}
            <span className="font-editorial font-normal italic text-accent">
              that makes AI useful.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.7] text-ink-secondary sm:text-[18px]">
            {PROFILE.intro}
          </p>

          <p className="mt-3 text-sm text-ink-muted">{PROFILE.availability}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-88"
            >
              Explore my work
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              View résumé
              <ArrowDown className="h-4 w-4" />
            </button>

            <a
              href="/api/resume?variant=ai&download=1"
              className="font-tech px-2 py-1 text-xs text-ink-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              PDF ↓
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-secondary">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent hover:underline"
            >
              GitHub
            </a>
            <span className="text-line-strong" aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-accent hover:underline"
            >
              LinkedIn
            </a>
            <span className="text-line-strong" aria-hidden="true">·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-accent hover:underline"
            >
              Email
            </a>
          </div>
        </div>

        {/* Interactive AURA Walkthrough */}
        <div className="min-w-0 lg:col-span-5">
          <AuraMiniDemo />
        </div>
      </div>
    </section>
  );
}
