import type { AboutData } from "@/lib/portfolio";

interface AboutProps {
  about: AboutData;
}

export default function About({ about }: AboutProps) {
  return (
    <section
      id="about"
      aria-label="About"
      className="scroll-mt-24 border-b border-[var(--outline-variant)] pb-16"
    >
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--primary)]">
          01 // About
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--on-surface)] mt-1">
          Background
        </h2>
      </div>

      <div className="space-y-4 leading-relaxed text-[var(--on-surface-variant)] max-w-prose">
        {about.paragraph1 && <p>{about.paragraph1}</p>}
        {about.paragraph2 && <p>{about.paragraph2}</p>}
        {about.paragraph3 && <p>{about.paragraph3}</p>}
      </div>

      {/* Engineering Impact / Telemetry Bento Grid */}
      {(about.stat_experience || about.stat_projects || about.stat_uptime || about.stat_users || about.target_qps || about.consensus || about.p99_latency) && (
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 backdrop-blur-sm">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {about.stat_experience_label || "Experience"}
            </div>
            <div className="mt-1.5 text-lg font-semibold text-[var(--text-primary)]">
              {about.stat_experience || "6+ Yrs"}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 backdrop-blur-sm">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {about.stat_apps_label || "Apps Built"}
            </div>
            <div className="mt-1.5 text-lg font-semibold text-[var(--accent-text)]">
              {about.stat_projects || about.target_qps || "12+"}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 backdrop-blur-sm">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {about.stat_tech_label || "Tech"}
            </div>
            <div className="mt-1.5 text-lg font-semibold text-[var(--text-primary)]">
              {about.stat_users || about.consensus || "50K+"}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 backdrop-blur-sm">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {about.stat_users_label || "Total Users"}
            </div>
            <div className="mt-1.5 text-lg font-semibold text-[var(--accent-text)]">
              {about.stat_uptime || about.p99_latency || "99.99%"}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
