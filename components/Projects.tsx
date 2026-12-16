import Image from "next/image";
import Link from "next/link";
import type { ProjectData } from "@/lib/portfolio";
import { Arrow } from "./Arrow";

interface ProjectsProps {
  projects: ProjectData[];
}

export default function Projects({ projects }: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-label="What I've Built"
      className="scroll-mt-24 border-b border-[var(--outline-variant)] pb-16"
    >
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--primary)]">
          03 // Projects
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--on-surface)] mt-1">
          Selected Work
        </h2>
      </div>

      <div>
        <ul className="space-y-4">
          {projects.map((project) => (
            <li key={project.id}>
              <div className="apple-press group relative grid gap-4 rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-lowest)] p-5 transition-colors hover:border-[var(--primary)] sm:grid-cols-8 sm:gap-8 md:gap-4">
                {/* Right / Main Info Column */}
                <div className="z-10 sm:order-2 sm:col-span-6">
                  <h3>
                    <a
                      className="inline-flex items-baseline font-semibold leading-tight text-[var(--text-primary)] hover:text-[var(--accent-text)] focus-visible:text-[var(--accent-text)] group/link text-base transition-colors"
                      href={project.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} (opens in a new tab)`}
                    >
                      <span className="absolute inset-0 hidden rounded-2xl lg:block" />
                      <span>
                        {project.title}{" "}
                        <span className="inline-block">
                          <Arrow external />
                        </span>
                      </span>
                    </a>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  {/* Stars / Forks metrics if available */}
                  {(project.stars || project.forks) && (
                    <div className="mt-2.5 flex items-center gap-4 text-xs font-mono text-[var(--text-muted)]">
                      {project.stars && (
                        <span className="inline-flex items-center gap-1 group-hover:text-[var(--text-primary)] transition-colors">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          >
                            <path d="M12 .7 15.46 7.7l7.73 1.12-5.6 5.46 1.33 7.7L12 18.35l-6.92 3.63 1.32-7.7L.8 8.82 8.54 7.7z" />
                          </svg>
                          <span>{project.stars}</span>
                        </span>
                      )}
                      {project.forks && (
                        <span className="inline-flex items-center gap-1 group-hover:text-[var(--text-primary)] transition-colors">
                          <svg
                            viewBox="0 0 16 16"
                            fill="currentColor"
                            className="w-3.5 h-3.5"
                            aria-hidden="true"
                          >
                            <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h4.5A2.25 2.25 0 0012.5 6.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm6.5-2.122a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM8 10.5a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v1.628a.75.75 0 001.5 0v-1.628z" />
                          </svg>
                          <span>{project.forks}</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Tech stack tags */}
                  {project.skills && project.skills.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used:">
                      {project.skills.map((skill) => (
                        <li key={skill}>
                          <div className="flex items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium leading-5 text-[var(--accent-text)]">
                            {skill}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Left Thumbnail Column */}
                {project.image_url && (
                    <div className="z-10 sm:order-1 sm:col-span-2 sm:translate-y-1 flex items-center justify-center rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-low)] p-1.5 max-h-48 overflow-hidden">
                      <Image
                        alt={project.image_alt || project.title}
                        loading="lazy"
                        width={400}
                        height={300}
                        src={project.image_url}
                        className="w-auto h-auto max-w-full max-h-44 object-contain rounded-sm"
                      />
                    </div>
                )}
                  </div>
            </li>
          ))}
        </ul>

        {/* View Full Project Archive Link */}
        <div className="mt-10">
          <Link
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-all group/link"
            href="/archive"
            aria-label="View Full Project Archive"
          >
            <span>
              View Full Project{" "}
              <span className="inline-block">
                Archive
                <Arrow />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
