import { ABOUT_PARAGRAPHS, SKILL_GROUPS } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1200px] border-t border-line px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid gap-14 lg:grid-cols-12">
        {/* Genuine First-Person Story */}
        <div className="lg:col-span-6">
          <p className="font-tech text-xs text-accent">About me</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
            How I ended up here.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-[1.75] text-ink-secondary">
            {ABOUT_PARAGRAPHS.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* Technical Expertise Connected to Real Projects */}
        <div className="lg:col-span-6">
          <p className="font-tech text-xs text-accent">Technical expertise</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
            Tools tied to shipped work.
          </h3>

          <div className="mt-6 divide-y divide-line border-y border-line">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{group.label}</p>
                  <p className="text-xs text-ink-muted">{group.context}</p>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
