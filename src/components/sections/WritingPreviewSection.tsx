import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNAL_POSTS } from "@/data/portfolio";

export function WritingPreviewSection() {
  return (
    <section
      id="writing"
      className="mx-auto max-w-[1040px] border-t border-line px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-tech text-xs text-accent">Engineering journal</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            Notes from real bugs.
          </h2>
        </div>
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          All notes
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="divide-y divide-line border-y border-line">
        {JOURNAL_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/writing/${post.slug}`}
            className="group grid gap-2 py-6 transition-colors hover:bg-surface-sub/50 sm:grid-cols-12 sm:items-baseline sm:px-3"
          >
            <div className="sm:col-span-8">
              <h3 className="text-lg font-medium text-ink transition-colors group-hover:text-accent">
                {post.title}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">{post.subtitle}</p>
            </div>
            <div className="flex items-center gap-3 font-tech text-xs text-ink-muted sm:col-span-4 sm:justify-end">
              <span>{post.readTime}</span>
              <span>·</span>
              <span>{post.date}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
