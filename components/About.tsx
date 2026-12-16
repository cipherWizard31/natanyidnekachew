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


    </section>
  );
}
