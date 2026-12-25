import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function WorksSection() {
  return (
    <section
      id="work"
      className="mx-auto max-w-[1040px] border-t border-line px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-12">
        <p className="font-tech text-xs text-ink-muted">Selected work</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
          Four engineering projects.
        </h2>
      </div>

      <div className="divide-y divide-line border-t border-line">
        {PROJECTS.map((project, idx) => (
          <article
            key={project.slug}
            className="grid items-start gap-8 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16"
          >
            {/* Narrative column */}
            <div className="min-w-0 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2 font-tech text-xs text-ink-muted">
                <span>{project.index}</span>
                <span>·</span>
                <span>{project.year}</span>
                {project.status === "In development" && (
                  <span className="rounded border border-line-strong bg-surface-sub px-1.5 py-0.5 text-[11px] text-ink-secondary">
                    In development
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-ink">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mt-1.5 font-tech text-[11px] text-ink-secondary">
                {project.outcomeLine}
              </p>

              <p className="mt-3 text-sm leading-[1.65] text-ink-secondary">
                {project.tagline}
              </p>

              <p className="mt-3 border-l border-line-strong pl-3 text-xs leading-relaxed text-ink-muted">
                {project.tradeoffQuote}
              </p>

              <p className="mt-4 font-tech text-[11px] text-ink-muted">
                {project.stack.join(" · ")}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  Case study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80"
                  >
                    Live
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-ink-secondary transition-colors hover:text-ink"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source
                </a>
              </div>
            </div>

            {/* Real screenshot (deployed apps) or clean local terminal trace (Auto-SRE) */}
            <div className="min-w-0 lg:col-span-7">
              {project.screenshot ? (
                <figure className="min-w-0">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block overflow-hidden rounded border border-line bg-surface transition-colors hover:border-line-strong"
                  >
                    <Image
                      src={project.screenshot.src}
                      alt={project.screenshot.alt}
                      width={1280}
                      height={800}
                      priority={idx === 0}
                      className="block h-auto w-full object-cover"
                    />
                  </Link>
                  <figcaption className="mt-2 font-tech text-[11px] text-ink-muted">
                    {project.screenshot.caption}
                  </figcaption>
                </figure>
              ) : (
                <figure className="min-w-0">
                  <div className="max-w-full overflow-x-auto rounded border border-line bg-[#0f0f10] p-4 sm:p-5">
                    <pre className="font-code text-[11px] leading-[1.7] text-[#e4e4e7]">
                      <code>{project.localTrace?.commands ?? project.snippet.code}</code>
                    </pre>
                  </div>
                  <figcaption className="mt-2 font-tech text-[11px] text-ink-muted">
                    {project.localTrace?.label ?? "Local execution excerpt"}
                  </figcaption>
                </figure>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
