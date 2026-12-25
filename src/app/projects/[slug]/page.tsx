import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { JOURNAL_POSTS, PROFILE, PROJECTS, SITE_URL } from "@/data/portfolio";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ArchitectureViewer } from "@/components/ui/ArchitectureViewer";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Case Study`,
    description: `${project.tagline} ${project.outcome}`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} · Akash Kumar`,
      description: project.tagline,
      url: `${SITE_URL}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];
  const relatedNote = JOURNAL_POSTS.find((j) => j.projectSlug === project.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    applicationCategory: project.category,
    operatingSystem: "Web",
    description: project.tagline,
    author: { "@type": "Person", name: PROFILE.fullName, url: SITE_URL },
    codeRepository: project.repoUrl,
    ...(project.liveUrl ? { url: project.liveUrl } : {}),
  };

  return (
    <SiteChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-[1040px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-sm text-ink-secondary transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          All case studies
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-line pb-10">
          <div className="flex flex-wrap items-center gap-3 font-tech text-xs text-ink-muted">
            <span className="text-accent">{project.index}</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.role}</span>
            {project.status === "In development" && (
              <span className="rounded border border-line-strong bg-surface-sub px-2 py-0.5 text-[11px] text-ink-secondary">
                In development
              </span>
            )}
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-[1.6] text-ink-secondary">
            {project.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded bg-accent-bg px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-85"
              >
                Open live demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <Github className="h-4 w-4" />
              View source code
            </a>
          </div>
          {project.hostNote && (
            <p className="mt-3 text-xs text-ink-muted">{project.hostNote}</p>
          )}
        </header>

        {/* Real Product Screenshot */}
        {project.screenshot && (
          <figure className="mt-10">
            <div className="overflow-hidden rounded border border-line bg-surface">
              <Image
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                width={1280}
                height={800}
                priority
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-2 font-tech text-[11px] text-ink-muted">
              {project.screenshot.caption}
            </figcaption>
          </figure>
        )}

        {/* Summary metrics row */}
        <section className="grid grid-cols-2 gap-4 border-b border-line py-8 sm:grid-cols-4">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <p className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                {m.label}
              </p>
              <p className="mt-1 text-lg font-semibold text-ink">{m.value}</p>
              {m.context && (
                <p className="mt-0.5 text-xs text-ink-secondary">{m.context}</p>
              )}
            </div>
          ))}
        </section>

        {/* Editorial Case Study Narrative */}
        <section className="grid gap-10 border-b border-line py-12 md:grid-cols-12">
          <div className="min-w-0 space-y-8 md:col-span-7">
            <div>
              <h2 className="font-tech text-xs uppercase tracking-wider text-accent">
                The problem
              </h2>
              <p className="mt-2.5 text-base leading-[1.75] text-ink-secondary">
                {project.problem}
              </p>
            </div>

            <div>
              <h2 className="font-tech text-xs uppercase tracking-wider text-accent">
                Engineering approach
              </h2>
              <p className="mt-2.5 text-base leading-[1.75] text-ink-secondary">
                {project.approach}
              </p>
            </div>

            <div>
              <h2 className="font-tech text-xs uppercase tracking-wider text-accent">
                One hard technical decision
              </h2>
              <p className="mt-2.5 text-base leading-[1.75] text-ink-secondary">
                {project.hardDecision}
              </p>
            </div>

            <div>
              <h2 className="font-tech text-xs uppercase tracking-wider text-accent">
                Why I wouldn&apos;t build it this way again
              </h2>
              <p className="mt-2.5 text-base leading-[1.75] text-ink-secondary">
                {project.rethink}
              </p>
            </div>

            <div>
              <h2 className="font-tech text-xs uppercase tracking-wider text-accent">
                Outcome
              </h2>
              <p className="mt-2.5 text-base leading-[1.75] text-ink-secondary">
                {project.outcome}
              </p>
            </div>

            <div>
              <h2 className="font-tech text-xs uppercase tracking-wider text-accent">
                What I would improve next
              </h2>
              <p className="mt-2.5 text-base leading-[1.75] text-ink-secondary">
                {project.improveNext}
              </p>
            </div>
          </div>

          <aside className="min-w-0 space-y-6 md:col-span-5">
            <div className="rounded border border-line bg-surface p-5">
              <h3 className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                Key highlights
              </h3>
              <ul className="mt-3 list-disc space-y-2 pl-4 text-sm leading-relaxed text-ink-secondary">
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="rounded border border-line bg-surface p-5">
              <h3 className="font-tech text-[11px] uppercase tracking-wider text-ink-muted">
                Stack
              </h3>
              <p className="mt-2.5 font-tech text-xs leading-relaxed text-ink">
                {project.stack.join(" · ")}
              </p>
            </div>

            {relatedNote && (
              <Link
                href={`/writing/${relatedNote.slug}`}
                className="block rounded border border-line bg-surface-sub/60 p-5 transition-colors hover:border-ink"
              >
                <p className="font-tech text-[11px] uppercase tracking-wider text-accent">
                  Related engineering note
                </p>
                <p className="mt-1.5 text-sm font-semibold text-ink">
                  {relatedNote.title}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">
                  {relatedNote.readTime} →
                </p>
              </Link>
            )}
          </aside>
        </section>

        {/* Interactive Architecture Diagram (Vertical on mobile, SVG on desktop) */}
        <section className="border-b border-line py-12">
          <p className="font-tech text-xs uppercase tracking-wider text-accent">
            System architecture
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            Select any component to inspect its protocol, latency profile, and role.
          </p>
          <div className="mt-6">
            <ArchitectureViewer slug={project.slug} />
          </div>
        </section>

        {/* Local Sandbox Terminal Trace (for projects in development without live deploy) */}
        {project.localTrace && (
          <section className="border-b border-line py-12">
            <p className="font-tech text-xs uppercase tracking-wider text-accent">
              Local run walkthrough
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Illustrative trace showing how crash deduplication, AST slicing, and the air-gapped Docker sandbox run locally.
            </p>
            <div className="mt-4 overflow-hidden rounded-lg border border-line bg-[#161816]">
              <div className="border-b border-white/10 px-4 py-2 font-tech text-[11px] text-[#a7ada3]">
                {project.localTrace.label}
              </div>
              <div className="overflow-x-auto p-5">
                <pre className="font-code text-xs leading-[1.75] text-[#e7e9e3]">
                  <code>{project.localTrace.commands}</code>
                </pre>
              </div>
            </div>
          </section>
        )}

        {/* Core Code Snippet */}
        <section className="border-b border-line py-12">
          <p className="font-tech text-xs uppercase tracking-wider text-accent">
            Implementation excerpt
          </p>
          <div className="mt-4 overflow-hidden rounded-lg border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line bg-surface-sub/60 px-4 py-2.5 font-tech text-[11px] text-ink-muted">
              <span>{project.snippet.file}</span>
              <span>{project.snippet.endpoint}</span>
            </div>
            <div className="overflow-x-auto bg-[#161816] p-5">
              <pre className="font-code text-xs leading-[1.75] text-[#e7e9e3]">
                <code>{project.snippet.code}</code>
              </pre>
            </div>
            <ul className="space-y-1.5 border-t border-line px-5 py-4 text-xs text-ink-secondary">
              {project.snippet.notes.map((n, i) => (
                <li key={i}>• {n}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Previous / Next Navigation */}
        <nav className="grid gap-4 pt-10 sm:grid-cols-2" aria-label="More projects">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="rounded-lg border border-line bg-surface p-5 transition-colors hover:border-accent"
          >
            <p className="inline-flex items-center gap-1 font-tech text-[11px] text-ink-muted">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous
            </p>
            <p className="mt-1.5 text-base font-semibold text-ink">{prevProject.title}</p>
            <p className="mt-0.5 text-xs text-ink-secondary">{prevProject.category}</p>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="rounded-lg border border-line bg-surface p-5 text-right transition-colors hover:border-accent"
          >
            <p className="inline-flex items-center gap-1 font-tech text-[11px] text-ink-muted">
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </p>
            <p className="mt-1.5 text-base font-semibold text-ink">{nextProject.title}</p>
            <p className="mt-0.5 text-xs text-ink-secondary">{nextProject.category}</p>
          </Link>
        </nav>
      </article>
    </SiteChrome>
  );
}
