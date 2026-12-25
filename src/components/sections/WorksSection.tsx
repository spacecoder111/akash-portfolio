import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function WorksSection() {
  return (
    <section
      id="work"
      className="mx-auto max-w-[1200px] border-t border-line px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mb-14 max-w-2xl">
        <p className="font-tech text-xs text-accent">Selected work</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
          Four engineering case studies.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-secondary">
          Each project has its own shareable case study with architecture diagrams, key trade-offs, and honest notes on what I would improve next.
        </p>
      </div>

      <div className="divide-y divide-line border-t border-line">
        {PROJECTS.map((project, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <article
              key={project.slug}
              className="grid items-start gap-8 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20"
            >
              {/* Narrative Side */}
              <div className={`min-w-0 lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
                <div className="flex flex-wrap items-center gap-3 font-tech text-xs text-ink-muted">
                  <span className="text-accent">{project.index}</span>
                  <span>{project.category}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                  {project.status === "In development" && (
                    <span className="rounded border border-line-strong bg-surface-sub px-2 py-0.5 text-[11px] text-ink-secondary">
                      In development
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="font-tech mt-2.5 text-xs font-medium text-accent">
                  {project.outcomeLine}
                </p>

                <p className="mt-3 text-base leading-[1.65] text-ink-secondary">
                  {project.tagline}
                </p>

                <p className="mt-3 border-l-2 border-line-strong pl-3 text-xs leading-relaxed text-ink-muted">
                  {project.tradeoffQuote}
                </p>

                <p className="font-tech mt-5 text-xs text-ink-muted">
                  {project.stack.join(" · ")}
                </p>

                {/* Distinct, accessible, non-nested action links */}
                <div className="mt-7 flex flex-wrap items-center gap-4 text-sm font-medium">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    Read case study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80"
                    >
                      Live demo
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
                    GitHub
                  </a>
                </div>
              </div>

              {/* Clean Technical Blueprint / Code Preview Side */}
              <div className={`min-w-0 lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-surface">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface-sub/60 px-4 py-2.5 font-tech text-[11px] text-ink-muted">
                    <span className="truncate">{project.snippet.file}</span>
                    <span className="shrink-0">{project.snippet.endpoint}</span>
                  </div>
                  <div className="max-w-full overflow-x-auto bg-[#161816] p-4 sm:p-5">
                    <pre className="font-code text-xs leading-[1.7] text-[#e7e9e3]">
                      <code>{project.snippet.code}</code>
                    </pre>
                  </div>
                  <div className="grid grid-cols-2 divide-x divide-line border-t border-line">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div key={m.label} className="px-4 py-3">
                        <p className="text-sm font-semibold text-ink">{m.value}</p>
                        <p className="text-[11px] text-ink-muted">
                          {m.context || m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
