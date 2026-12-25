import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JOURNAL_POSTS, PROJECTS } from "@/data/portfolio";
import { SiteChrome } from "@/components/layout/SiteChrome";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Note not found" };
  return {
    title: post.title,
    description: post.subtitle,
    alternates: { canonical: `/writing/${post.slug}` },
  };
}

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = JOURNAL_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const project = PROJECTS.find((p) => p.slug === post.projectSlug);

  return (
    <SiteChrome>
      <article className="mx-auto max-w-[760px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
        <Link
          href="/writing"
          className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          All notes
        </Link>

        <header className="mt-8 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-3 font-tech text-xs text-ink-muted">
            {project && (
              <Link
                href={`/projects/${project.slug}`}
                className="text-accent hover:underline"
              >
                {project.title}
              </Link>
            )}
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>{post.date}</span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {post.subtitle}
          </p>
        </header>

        {post.comparison && (
          <div className="mt-10 grid gap-4 rounded-lg border border-line bg-surface p-5 sm:grid-cols-2">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                {post.comparison.beforeLabel}
              </p>
              <ol className="mt-3 space-y-1.5 text-xs text-ink-secondary">
                {post.comparison.beforeSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="font-tech text-ink-muted">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
              <p className="font-tech text-[11px] uppercase tracking-wider text-accent">
                {post.comparison.afterLabel}
              </p>
              <ol className="mt-3 space-y-1.5 text-xs text-ink">
                {post.comparison.afterSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="font-tech text-accent">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-base leading-[1.8] text-ink-secondary">
                {section.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {section.code && (
                <div className="mt-5 overflow-hidden rounded-lg border border-line bg-[#161816]">
                  <div className="border-b border-white/10 px-4 py-2 font-tech text-[11px] text-[#a7ada3]">
                    {section.code.file}
                  </div>
                  <div className="overflow-x-auto p-4 sm:p-5">
                    <pre className="font-code text-xs leading-[1.7] text-[#e7e9e3]">
                      <code>{section.code.content}</code>
                    </pre>
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {project && (
          <div className="mt-14 rounded-lg border border-line bg-surface p-6">
            <p className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
              Related case study
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-ink">{project.title}</p>
                <p className="text-sm text-ink-secondary">{project.tagline}</p>
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-xs font-medium text-paper transition-opacity hover:opacity-90"
              >
                Read case study
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </article>
    </SiteChrome>
  );
}
