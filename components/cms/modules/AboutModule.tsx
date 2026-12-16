"use client";

import type { AboutData } from "../types";
import type { SocialLinkData } from "@/lib/portfolio";

interface Props {
  aboutData: AboutData;
  initialAbout: AboutData;
  socialLinks?: SocialLinkData[];
  onSocialLinksChange?: (links: SocialLinkData[]) => void;
  isSaving: boolean;
  onChange: (updated: AboutData) => void;
  onDiscard: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function AboutModule({
  aboutData,
  initialAbout,
  socialLinks = [],
  onSocialLinksChange,
  isSaving,
  onChange,
  onDiscard,
  onSubmit,
}: Props) {
  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      {/* ── Live Preview ─────────────────────────────────────────── */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[var(--on-surface)] flex items-center gap-2">
            <span className="material-symbols-outlined text-[var(--primary)] text-[18px]">visibility</span>
            <span>Real-Time Preview</span>
          </h2>
        </div>

        <div className="p-6 rounded-sm bg-[var(--surface-low)]/60 border border-[var(--outline-variant)]/60  space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--outline-variant)]/40">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--primary)] font-medium">
              About Me
            </span>
          </div>

          <div className="space-y-3 text-xs text-[var(--on-surface-variant)] leading-relaxed">
            <p className="line-clamp-4">{aboutData.paragraph1}</p>
            <p className="line-clamp-4">{aboutData.paragraph2}</p>
            <p className="line-clamp-3">{aboutData.paragraph3}</p>
          </div>

          {/*  Stats Widget Preview */}
          <div className="mt-4 p-3.5 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)] shadow-sm">
            <div className="flex items-center justify-between pb-2 border-b border-[var(--surface-container)]">
              <span className="font-mono text-[10px] text-[var(--on-surface-variant)] uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] animate-pulse" />
                Stats &amp; Impact
              </span>
              <span className="font-mono text-[10px] text-[var(--primary)] font-medium">
                {aboutData.stat_experience || "6+ Yrs"} {aboutData.stat_experience_label || "Experience"}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-2 pt-1 text-left">
              {[
                { label: aboutData.stat_apps_label || "Apps Built", value: aboutData.stat_projects || "12+", color: "text-[#e2e8f0]" },
                { label: aboutData.stat_tech_label || "Tech", value: aboutData.stat_users || "50K+", color: "text-[#e2e8f0]" },
                { label: aboutData.stat_users_label || "Total Users", value: aboutData.stat_uptime || "99.99%", color: "text-[var(--primary)]" },
              ].map(({ label, value, color }) => (
                <div key={label}>
                  <span className="font-mono text-[10px] text-[var(--on-surface-variant)] block truncate">{label}</span>
                  <span className={`font-mono text-xs font-semibold ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Edit Form ────────────────────────────────────────────── */}
      <div className="lg:col-span-7 p-6 md:p-8 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)]/60  space-y-6">
        <div className="flex items-center justify-between border-b border-[var(--outline-variant)]/50 pb-4">
          <div>
            <span className="text-xs font-mono text-[var(--on-surface-variant)]">CONTENT</span>
            <h3 className="text-lg font-semibold text-[var(--on-surface)]">
              Edit About Narrative &amp; Client Stats
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onDiscard}
              className="px-3.5 py-1.5 rounded-sm border border-[var(--outline-variant)] hover:bg-[var(--surface-low)] text-xs font-mono text-[var(--on-surface)] transition-colors"
            >
              Discard
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-4 py-1.5 rounded-sm bg-[var(--primary)] text-[var(--on-primary)] text-xs font-mono font-semibold hover:bg-[var(--primary-container)] transition-all disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>

        {/* Narrative paragraphs */}
        {(
          [
            { name: "paragraph1" as const, label: "Paragraph 1: Background & Origins", rows: 3 },
            { name: "paragraph2" as const, label: "Paragraph 2: Engineering Philosophy & Tooling", rows: 4 },
            { name: "paragraph3" as const, label: "Paragraph 3: Current Research & Interests", rows: 3 },
          ] as const
        ).map(({ name, label, rows }) => (
          <div key={name} className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase tracking-wide">
              {label}
            </label>
            <textarea
              name={name}
              rows={rows}
              value={aboutData[name]}
              onChange={(e) => onChange({ ...aboutData, [name]: e.target.value })}
              className="w-full px-4 py-3 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
        ))}

        {/*  Stats & Impact Metric Controls */}
        <div className="pt-2 border-t border-[var(--outline-variant)]/40 space-y-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--primary)] font-medium block">
              Stats &amp; Impact Controls
            </span>
          </div>

          <div className="space-y-4">
            {[
              {
                labelName: "stat_experience_label" as const,
                labelTitle: "Stat 1 Label",
                labelDefault: "Experience",
                valName: "stat_experience" as const,
                valTitle: "Stat 1 Value",
                valDefault: "6+ Yrs",
                accent: false,
              },
              {
                labelName: "stat_apps_label" as const,
                labelTitle: "Stat 2 Label",
                labelDefault: "Apps Built",
                valName: "stat_projects" as const,
                valTitle: "Stat 2 Value",
                valDefault: "12+",
                accent: true,
              },
              {
                labelName: "stat_tech_label" as const,
                labelTitle: "Stat 3 Label",
                labelDefault: "Tech",
                valName: "stat_users" as const,
                valTitle: "Stat 3 Value",
                valDefault: "50K+",
                accent: false,
              },
              {
                labelName: "stat_users_label" as const,
                labelTitle: "Stat 4 Label",
                labelDefault: "Total Users",
                valName: "stat_uptime" as const,
                valTitle: "Stat 4 Value",
                valDefault: "99.99%",
                accent: true,
              },
            ].map(({ labelName, labelTitle, labelDefault, valName, valTitle, valDefault, accent }) => (
              <div key={labelName} className="p-3.5 rounded-sm bg-[var(--surface)]/80 border border-[var(--outline-variant)] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-[var(--on-surface-variant)] uppercase">{labelTitle}</label>
                  <input
                    type="text"
                    placeholder={labelDefault}
                    value={aboutData[labelName] ?? ""}
                    onChange={(e) => onChange({ ...aboutData, [labelName]: e.target.value })}
                    className="w-full px-3 py-2 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-sm font-mono text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-[var(--on-surface-variant)] uppercase">{valTitle}</label>
                  <input
                    type="text"
                    placeholder={valDefault}
                    value={aboutData[valName] ?? ""}
                    onChange={(e) => onChange({ ...aboutData, [valName]: e.target.value })}
                    className={`w-full px-3 py-2 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-sm font-mono focus:border-[var(--primary)] focus:outline-none ${accent ? "text-[var(--primary)]" : "text-[var(--on-surface)]"
                      }`}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Social Links Editor */}
          <div className="pt-4 border-t border-[var(--outline-variant)] space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">
                  Social Links
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onSocialLinksChange?.([
                      ...socialLinks,
                      {
                        id: Date.now(),
                        name: "GitHub",
                        icon: "github",
                        href: "https://",
                        label: "GitHub",
                        display_order: socialLinks.length + 1,
                      },
                    ])
                  }
                  className="apple-press px-2.5 py-1 rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-low)] hover:border-[var(--primary)] text-[11px] font-mono text-[var(--primary)]"
                >
                  + Add Link
                </button>
              </div>

              <div className="space-y-2.5">
                {socialLinks.map((link, idx) => (
                  <div
                    key={link.id ?? idx}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2.5 rounded-sm bg-[var(--surface-low)] border border-[var(--outline-variant)]"
                  >
                    <input
                      type="text"
                      placeholder="Platform (e.g. GitHub)"
                      value={link.name}
                      onChange={(e) => {
                        const next = [...socialLinks];
                        next[idx] = { ...link, name: e.target.value, icon: e.target.value.toLowerCase(), label: e.target.value };
                        onSocialLinksChange?.(next);
                      }}
                      className="sm:col-span-4 px-2.5 py-1.5 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-xs font-mono text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
                    />
                    <input
                      type="url"
                      placeholder="https://..."
                      value={link.href}
                      onChange={(e) => {
                        const next = [...socialLinks];
                        next[idx] = { ...link, href: e.target.value };
                        onSocialLinksChange?.(next);
                      }}
                      className="sm:col-span-7 px-2.5 py-1.5 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)] text-xs font-mono text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => onSocialLinksChange?.(socialLinks.filter((_, i) => i !== idx))}
                      className="sm:col-span-1 flex items-center justify-center p-1.5 rounded-sm text-[var(--on-surface-variant)] hover:text-red-600"
                      aria-label="Remove social link"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
        </div>
      </div>
    </form>
  );
}
