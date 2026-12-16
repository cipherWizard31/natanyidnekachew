import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Testimonials from "@/components/Testimonials";
import { SocialIcon } from "@/components/SocialIcon";
import { getPortfolioData } from "@/lib/portfolio";

export default function Home() {
  const data = getPortfolioData();
  const { profile, about, socialLinks } = data;

  return (
    <div className="relative min-h-screen flex flex-col">

      <a
        href="#content"
        className="absolute left-0 top-0 block -translate-x-full rounded-sm bg-[var(--primary)] px-4 py-3 text-xs font-mono font-semibold uppercase tracking-widest text-[var(--on-primary)] focus-visible:translate-x-0 z-50 transition"
      >
        Skip to Content
      </a>

      {/* Translucent Top Site Navigation (Apple Design §12) */}
      <header className="sticky top-0 z-30 border-b border-[var(--outline-variant)] bg-[var(--surface-translucent)] backdrop-blur-xl backdrop-saturate-150">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-sm"
          >
            <span className="w-2.5 h-2.5 bg-[var(--primary)] inline-block rounded-none" aria-hidden="true" />
            <span className="font-display text-base font-semibold text-[var(--on-surface)] tracking-tight">
              {profile.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className="text-sm font-medium text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] transition-colors"
            >
              About
            </a>
            <a
              href="#experience"
              className="text-sm font-medium text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] transition-colors"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="text-sm font-medium text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] transition-colors"
            >
              Projects
            </a>
            <a
              href="#certifications"
              className="text-sm font-medium text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] transition-colors"
            >
              Certifications
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] transition-colors"
            >
              Testimonials
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label || social.name} (opens in a new tab)`}
                title={social.label || social.name}
                className="apple-press inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-lowest)] text-[var(--on-surface-variant)] hover:text-[var(--primary)] hover:border-[var(--primary)]"
              >
                <SocialIcon name={social.name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section — Stitch Architectural Layout */}
        <section aria-labelledby="hero-heading" className="border-b border-[var(--outline-variant)]">
          <div className="max-w-[1200px] mx-auto px-6 py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Hero Copy */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-[var(--primary)] bg-[var(--secondary-container)] px-2.5 py-1 rounded-sm font-medium">
                    {profile.title}
                  </span>
                </div>

                <h1
                  id="hero-heading"
                  className="font-display text-4xl sm:text-5xl lg:text-[56px] lg:leading-[62px] font-semibold tracking-[-0.03em] text-[var(--on-surface)] text-balance"
                >
                  {profile.name}
                </h1>

                <p className="text-lg leading-relaxed text-[var(--on-surface-variant)] max-w-prose text-pretty">
                  {profile.summary}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#projects"
                    className="apple-press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[var(--primary)] text-[var(--on-primary)] border border-[var(--primary)] hover:bg-[var(--primary-container)] hover:border-[var(--primary-container)] text-sm font-medium"
                  >
                    <span>View My Work</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_downward
                    </span>
                  </a>

                  {profile.resume_url && (
                    <a
                      href={profile.resume_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="apple-press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[var(--surface-lowest)] text-[var(--on-surface)] border border-[var(--outline-variant)] hover:bg-[var(--surface-low)] hover:border-[var(--outline)] text-sm font-medium"
                    >
                      <span>View Résumé</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        north_east
                      </span>
                    </a>
                  )}
                </div>
              </div>

              {/* Architectural Telemetry & System Spec Panel */}
              <div className="lg:col-span-5">
                <div className="bg-[var(--surface-lowest)] border border-[var(--outline-variant)] rounded-sm overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-[var(--outline-variant)] bg-[var(--surface-low)] flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--on-surface)]">
                      sys.profile // {profile.name.toLowerCase().replace(/\s+/g, "-")}
                    </span>
                    <span className="font-mono text-xs text-[var(--primary)] tabular-nums">
                      live
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-4 border-b border-[var(--outline-variant)] pb-4">
                      <div>
                        <span className="text-xs font-medium text-[var(--on-surface-variant)] block">
                          {about.stat_experience_label || "Experience"}
                        </span>
                        <span className="font-display text-2xl font-semibold text-[var(--on-surface)] tabular-nums mt-0.5 block">
                          {about.stat_experience || "6+ Yrs"}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs font-medium text-[var(--on-surface-variant)] block">
                          {about.stat_apps_label || "Apps Built"}
                        </span>
                        <span className="font-display text-2xl font-semibold text-[var(--primary)] tabular-nums mt-0.5 block">
                          {about.stat_projects || about.target_qps || "12+"}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 font-mono text-xs">
                      <div className="flex items-center justify-between py-1 border-b border-[var(--surface-container)]">
                        <span className="text-[var(--on-surface-variant)]">
                          {about.stat_tech_label || "Tech"}
                        </span>
                        <span className="text-[var(--on-surface)]">
                          {about.stat_users || about.consensus || "Full Stack"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between py-1">
                        <span className="text-[var(--on-surface-variant)]">
                          {about.stat_users_label || "Total Users"}
                        </span>
                        <span className="text-[var(--primary)]">
                          {about.stat_uptime || about.p99_latency || "99.99%"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Sections */}
        <div id="content" className="max-w-[1200px] mx-auto px-6 py-16 md:py-20 space-y-20 md:space-y-28">
          <About about={data.about} skillCategories={data.skillCategories} />
          <Experience experiences={data.experiences} resumeUrl={data.profile.resume_url} />
          <Projects projects={data.projects} />
          <Certifications certifications={data.certifications} />
          <Testimonials testimonials={data.testimonials} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--outline-variant)] bg-[var(--surface-lowest)]">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs font-mono text-[var(--on-surface-variant)]">
            <span className="w-2 h-2 bg-[var(--primary)] inline-block rounded-none" aria-hidden="true" />
            <span className="font-semibold text-[var(--on-surface)]">{profile.name}</span>
            <span>·</span>
            <span>{profile.title}</span>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label || social.name} (opens in a new tab)`}
                title={social.label || social.name}
                className="apple-press inline-flex items-center justify-center w-8 h-8 rounded-sm border border-[var(--outline-variant)] bg-[var(--surface)] text-[var(--on-surface-variant)] hover:text-[var(--primary)] hover:border-[var(--primary)]"
              >
                <SocialIcon name={social.name} className="h-4 w-4" />
              </a>
            ))}
            <a
              href="#top"
              className="apple-press inline-flex items-center gap-1 px-3 py-1.5 rounded-sm border border-[var(--outline-variant)] bg-[var(--surface)] text-xs font-mono text-[var(--on-surface-variant)] hover:text-[var(--primary)] hover:border-[var(--primary)]"
            >
              <span>Top</span>
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">arrow_upward</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
