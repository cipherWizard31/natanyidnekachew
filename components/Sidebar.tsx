"use client";

import { useEffect, useState } from "react";
import type { ProfileData, SocialLinkData } from "@/lib/portfolio";
import { SocialIcon } from "./SocialIcon";

interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "testimonials", label: "Testimonials" },
];

interface SidebarProps {
  profile: ProfileData;
  socialLinks: SocialLinkData[];
}

export default function Sidebar({ profile, socialLinks }: SidebarProps) {
  const [activeSection, setActiveSection] = useState<string>("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-10% 0px -55% 0px", threshold: 0 }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setActiveSection(targetId);
      window.history.pushState(null, "", `#${targetId}`);
    }
  };

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[44%] lg:flex-col lg:justify-between lg:py-20">
      <div>
        {/* Name, Title & Tagline */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-sm mb-5">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
          <span className="font-mono tracking-tight">Portfolio</span>
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          <a href="/" className="hover:opacity-90 transition-opacity">
            {profile.name}
          </a>
        </h1>
        <h2 className="mt-3 text-base font-semibold tracking-tight text-[var(--accent-text)] sm:text-lg">
          {profile.title}
        </h2>
        <p className="mt-4 max-w-sm leading-relaxed text-[var(--text-secondary)] text-sm sm:text-base">
          {profile.summary}
        </p>

        {/* Navigation Indicator & Jump Links */}
        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-14 w-max space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    className={`group flex items-center py-2.5 transition-all ${
                      isActive
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    <span
                      className={`mr-4 h-px transition-all duration-300 motion-reduce:transition-none ${
                        isActive
                          ? "w-14 bg-[var(--accent)]"
                          : "w-6 bg-[var(--border-strong)] group-hover:w-12 group-hover:bg-[var(--text-primary)]"
                      }`}
                    />
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest">
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Social Links */}
      <ul className="mt-8 flex items-center gap-3" aria-label="Social media">
        {socialLinks.map((social) => (
          <li key={social.id} className="shrink-0">
            <a
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent-text)] hover:shadow-sm"
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${social.label || social.name} (opens in a new tab)`}
              title={social.label || social.name}
            >
              <span className="sr-only">{social.label || social.name}</span>
              <SocialIcon name={social.name} className="h-5 w-5" />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
