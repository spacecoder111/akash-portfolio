import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CODING_PROFILES,
  EDUCATION,
} from "@/data/portfolio";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="mx-auto max-w-[1200px] border-t border-line px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-tech text-xs text-accent">Education</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">
            {EDUCATION.school}
          </h2>
          <p className="mt-1.5 text-sm text-ink-secondary">{EDUCATION.degree}</p>
          <p className="font-tech mt-3 text-xs text-ink-muted">
            CGPA {EDUCATION.cgpa} · {EDUCATION.location}
          </p>
          <p className="mt-1 text-xs text-ink-muted">{EDUCATION.period}</p>

          <div className="mt-8 border-t border-line pt-6">
            <p className="font-tech text-xs text-ink-muted">Profiles</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              {CODING_PROFILES.map((p) => (
                <a
                  key={p.label}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {p.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-10 lg:col-span-7">
          <div>
            <p className="font-tech text-xs text-accent">Hackathons &amp; achievements</p>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {ACHIEVEMENTS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{item.title}</p>
                    <p className="text-xs text-ink-secondary">{item.issuer}</p>
                  </div>
                  <span className="font-tech shrink-0 text-xs text-ink-muted">
                    {item.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-tech text-xs text-accent">Certifications</p>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-medium text-ink">{cert.title}</p>
                    <p className="text-xs text-ink-secondary">{cert.issuer}</p>
                  </div>
                  <span className="font-tech shrink-0 text-xs text-ink-muted">
                    {cert.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
