import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { getPortfolioData } from "@/lib/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Certificates | Natan Yidnekachew",
  description: "Complete gallery of certifications, credentials, and verified achievements.",
};

export default function CertificatesArchivePage() {
  const data = getPortfolioData();
  const profileName = data.profile?.name || "Natan Yidnekachew";
  const certifications = data.certifications || [];

  return (
    <div className="relative min-h-screen">
      <div className="mx-auto min-h-screen max-w-[1200px] px-6 py-12 font-sans md:py-20">
        {/* Back Link */}
        <Link
          href="/"
          className="group mb-3 inline-flex items-center font-semibold leading-tight text-[var(--primary)] text-sm hover:underline"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="mr-1 h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-2"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
              clipRule="evenodd"
            />
          </svg>
          {profileName}
        </Link>

        {/* Page Title */}
        <div className="mb-12">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--on-surface)] sm:text-5xl">
            All Certificates
          </h1>
          <p className="mt-3 text-sm text-[var(--on-surface-variant)]">
            {certifications.length} verified credentials and certifications.
          </p>
        </div>

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cred) => (
            <div
              key={cred.id}
              className="apple-press flex flex-col justify-between rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-lowest)] p-5 transition-colors hover:border-[var(--primary)]"
            >
              <div>
                {cred.image_url && (
                  <div className="mb-4 flex items-center justify-center rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-low)] p-2 max-h-48 overflow-hidden">
                    <Image
                      src={cred.image_url}
                      alt={cred.title}
                      width={400}
                      height={300}
                      loading="lazy"
                      className="w-auto h-auto max-w-full max-h-44 object-contain rounded-sm"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--primary)]">
                    {cred.issuer}
                  </span>
                  <span className="font-mono text-xs text-[var(--on-surface-variant)]">
                    {cred.year || cred.date}
                  </span>
                </div>

                <h2 className="font-display text-lg font-semibold text-[var(--on-surface)] leading-snug">
                  {cred.title}
                </h2>

                {cred.description && (
                  <p className="mt-2 text-sm leading-relaxed text-[var(--on-surface-variant)]">
                    {cred.description}
                  </p>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--outline-variant)] flex flex-col gap-3">
                {cred.skills && cred.skills.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label="Skills covered">
                    {cred.skills.map((skill) => (
                      <li key={skill}>
                        <span className="inline-flex items-center rounded-sm bg-[var(--secondary-container)] px-2.5 py-0.5 text-xs font-medium text-[var(--on-secondary-container)]">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {cred.verify_url && (
                  <div className="flex items-center justify-end text-xs font-mono">
                    <a
                      href={cred.verify_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-[var(--on-surface)] hover:text-[var(--primary)] font-medium"
                    >
                      <span>Verify</span>
                      <Arrow external />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

