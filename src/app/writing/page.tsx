import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JOURNAL_POSTS, PROJECTS } from "@/data/portfolio";
import { SiteChrome } from "@/components/layout/SiteChrome";

export const metadata: Metadata = {
  title: "Engineering Journal",
  description:
    "Short engineering notes on real bugs, trade-offs, and architecture decisions across AURA, Twiggy Genie, and JobConnect.",
  alternates: { canonical: "/writing" },
};

export default function WritingIndexPage() {
  return (
    <SiteChrome>
      <section className="mx-auto max-w-[920px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>

        <header className="mt-8 pb-10">
          <p className="font-tech text-xs text-accent">Engineering journal</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            Notes from real bugs.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-secondary">
            Short write-ups covering what broke, why I picked a specific trade-off, and what remains to be improved.
          </p>
        </header>

        <div className="divide-y divide-line border-y border-line">
          {JOURNAL_POSTS.map((post) => {
            const proj = PROJECTS.find((p) => p.slug === post.projectSlug);
            return (
              <Link
                key={post.slug}
                href={`/writing/${post.slug}`}
                className="group block py-7 transition-colors hover:bg-surface-sub/40 sm:px-4"
              >
                <div className="flex flex-wrap items-center gap-3 font-tech text-xs text-ink-muted">
                  {proj && <span className="text-accent">{proj.title}</span>}
                  <span>{post.readTime}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="mt-2 flex items-center justify-between gap-4 text-xl font-semibold tracking-[-0.02em] text-ink group-hover:text-accent">
                  <span>{post.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {post.subtitle}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </SiteChrome>
  );
}
