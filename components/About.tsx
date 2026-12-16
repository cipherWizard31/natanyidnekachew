import type { AboutData, SkillCategoryData } from "@/lib/portfolio";

interface AboutProps {
  about: AboutData;
  skillCategories?: SkillCategoryData[];
}

export default function About({ about, skillCategories = [] }: AboutProps) {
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

      {/* Coding Frameworks & Technical Arsenal */}
      {skillCategories.length > 0 && (
        <div className="mt-8 space-y-5">
          {skillCategories.map((cat) => (
            <div key={cat.id}>
              <div className="font-mono text-sm uppercase tracking-wider text-[var(--primary)] mb-2">
                {cat.title}
              </div>
              <ul className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <li key={skill}>
                    <span className="inline-flex items-center rounded-sm bg-[var(--secondary-container)] px-3 py-1 text-sm font-medium text-[var(--on-secondary-container)]">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}


    </section>
  );
}
