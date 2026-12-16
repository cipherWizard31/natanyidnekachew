import type { ExperienceData } from "@/lib/portfolio";
import { Arrow } from "./Arrow";

interface ExperienceProps {
  experiences: ExperienceData[];
  resumeUrl: string;
}

export default function Experience({ experiences, resumeUrl }: ExperienceProps) {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="scroll-mt-24 border-b border-[var(--outline-variant)] pb-16"
    >
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--primary)]">
          02 // Experience
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--on-surface)] mt-1">
          Career History
        </h2>
      </div>

      <div>
        <ol className="space-y-4">
          {experiences.map((exp) => (
            <li key={exp.id}>
              <div className="apple-press group relative grid rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-lowest)] p-5 transition-colors hover:border-[var(--primary)] sm:grid-cols-8 sm:gap-8 md:gap-4">
                {/* Period / Timeline Date */}
                <header
                  className="z-10 mb-2 mt-0.5 font-display text-base sm:text-lg font-semibold tracking-tight text-[var(--primary)] tabular-nums sm:col-span-2"
                  aria-label={exp.period}
                >
                  {exp.period}
                </header>

                {/* Content */}
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-semibold leading-snug text-[var(--text-primary)]">
                    <div>
                      <a
                        className="inline-flex items-baseline font-semibold leading-tight text-[var(--text-primary)] hover:text-[var(--accent-text)] focus-visible:text-[var(--accent-text)] group/link text-base transition-colors"
                        href={exp.company_url || "#"}
                        target={exp.company_url ? "_blank" : undefined}
                        rel={exp.company_url ? "noreferrer noopener" : undefined}
                        aria-label={`${exp.role} at ${exp.company} (opens in a new tab)`}
                      >
                        <span className="absolute inset-0 hidden rounded-2xl lg:block" />
                        <span>
                          {exp.role} ·{" "}
                          <span className="inline-block">
                            {exp.company}
                            {exp.company_url && <Arrow external />}
                          </span>
                        </span>
                      </a>
                    </div>
                  </h3>

                  {exp.tagline && (
                    <div className="text-xs font-mono text-[var(--text-muted)] mt-1" aria-hidden="true">
                      {exp.tagline}
                    </div>
                  )}

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.description}
                  </p>

                  {/* Skills / Technology Pills */}
                  {exp.skills && exp.skills.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
                      {exp.skills.map((skill) => (
                        <li key={skill}>
                          <div className="flex items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium leading-5 text-[var(--accent-text)]">
                            {skill}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* View Full Résumé Link */}
        <div className="mt-10">
          <a
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-all group/link"
            href={resumeUrl || "/resume.pdf"}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="View Full Résumé (opens in a new tab)"
          >
            <span>
              View Full{" "}
              <span className="inline-block">
                Résumé
                <Arrow external />
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
