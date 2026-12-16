"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CertificationData } from "@/lib/portfolio";
import { Arrow } from "./Arrow";

interface CertificationsProps {
  certifications: CertificationData[];
}

export default function Certifications({ certifications }: CertificationsProps) {
  const [selectedCert, setSelectedCert] = useState<CertificationData | null>(null);

  return (
    <section
      id="certifications"
      aria-label="Certifications & credentials"
      className="scroll-mt-24 border-b border-[var(--outline-variant)] pb-16"
    >
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--primary)]">
          04 // Credentials
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--on-surface)] mt-1">
          Certifications
        </h2>
      </div>

      <div>
        <ol className="space-y-4">
          {certifications.slice(0, 5).map((cred) => (
            <li key={cred.id}>
              <div
                onClick={() => setSelectedCert(cred)}
                className="apple-press group relative grid rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-lowest)] p-5 transition-colors hover:border-[var(--primary)] sm:grid-cols-8 sm:gap-8 md:gap-4 cursor-pointer"
              >
                {/* Left Year/Date & Thumbnail */}
                <header
                  className="z-10 mb-2 mt-1 sm:col-span-2 flex flex-col gap-2"
                  aria-label={cred.year || cred.date}
                >
                  <span className="font-mono text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">
                    {cred.year || cred.date}
                  </span>
                  {cred.image_url && (
                    <div className="flex items-center justify-center rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-low)] p-1.5 max-h-36 overflow-hidden">
                      <Image
                        src={cred.image_url}
                        alt={cred.title}
                        width={300}
                        height={200}
                        loading="lazy"
                        className="w-auto h-auto max-w-full max-h-32 object-contain rounded-sm"
                      />
                    </div>
                  )}
                </header>

                {/* Right Content */}
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-semibold leading-snug text-[var(--text-primary)]">
                    <span className="inline-flex items-baseline font-semibold leading-tight text-[var(--text-primary)] group-hover:text-[var(--accent-text)] transition-colors text-base">
                      <span className="absolute inset-0 hidden rounded-2xl lg:block" />
                      <span>
                        {cred.title} ·{" "}
                        <span className="inline-block text-[var(--text-secondary)] group-hover:text-[var(--accent-text)]">
                          {cred.issuer}
                        </span>
                      </span>
                    </span>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {cred.description}
                  </p>

                  {/* Skills */}
                  {cred.skills && cred.skills.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Skills covered">
                      {cred.skills.map((skill) => (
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

        {/* View All Certificates Link */}
        <div className="mt-10">
          <Link
            className="apple-press inline-flex items-center gap-1.5 rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-lowest)] px-4 py-2.5 text-sm font-semibold text-[var(--on-surface)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors group/link"
            href="/certificates"
            aria-label="View All Certificates"
          >
            <span>
              View All{" "}
              <span className="inline-block">
                Certificates
                <Arrow />
              </span>
            </span>
          </Link>
        </div>
      </div>

      {/* Verification Modal dialog */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 text-[var(--text-secondary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
                  {selectedCert.issuer}
                </span>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mt-1">
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] p-1.5 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedCert.description}
            </p>

            {selectedCert.verify_url && (
              <div className="mt-6">
                <a
                  href={selectedCert.verify_url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 font-medium text-sm text-[var(--accent-text)] hover:opacity-80 transition-opacity"
                >
                  <span>Verify Credential</span>
                  <Arrow external />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
