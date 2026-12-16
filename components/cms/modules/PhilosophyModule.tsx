"use client";

import type { PhilosophyData } from "@/lib/portfolio";

interface Props {
  philosophyForm: PhilosophyData;
  isSaving: boolean;
  onChangeForm: (updater: (prev: PhilosophyData) => PhilosophyData) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function PhilosophyModule({
  philosophyForm,
  isSaving,
  onChangeForm,
  onSubmit,
}: Props) {
  return (
    <form
      onSubmit={onSubmit}
      className="max-w-4xl mx-auto p-6 md:p-8 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)]/60  space-y-6"
    >
      <div className="flex items-center justify-between border-b border-[var(--outline-variant)]/50 pb-4">
        <div>
          <span className="text-xs font-mono text-[var(--on-surface-variant)]">EDITORIAL PRINCIPLES</span>
          <h3 className="text-lg font-semibold text-[var(--on-surface)]">
            Beyond the Code / Philosophy Studio
          </h3>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="px-4 py-1.5 rounded-sm bg-[var(--primary)] text-[var(--on-primary)] text-xs font-mono font-semibold hover:bg-[var(--primary-container)] transition-all disabled:opacity-50"
        >
          {isSaving ? "Saving..." : "Update Principle"}
        </button>
      </div>

      {/* Principle Tag & Title */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">
            Principle Tag Header
          </label>
          <input
            type="text"
            value={philosophyForm.principle_tag}
            onChange={(e) =>
              onChangeForm((prev) => ({
                ...prev,
                principle_tag: e.target.value,
              }))
            }
            required
            className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm font-mono text-[var(--primary)] focus:border-[var(--primary)] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">
            Section Title
          </label>
          <input
            type="text"
            value={philosophyForm.title}
            onChange={(e) =>
              onChangeForm((prev) => ({
                ...prev,
                title: e.target.value,
              }))
            }
            required
            className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
          />
        </div>
      </div>

      {/* Paragraph 1 */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">
          Paragraph 1 (The Role of Engineers in the AI Era)
        </label>
        <textarea
          rows={4}
          value={philosophyForm.paragraph1}
          onChange={(e) =>
            onChangeForm((prev) => ({
              ...prev,
              paragraph1: e.target.value,
            }))
          }
          required
          className="w-full px-4 py-3 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none resize-none leading-relaxed"
        />
      </div>

      {/* Paragraph 2 */}
      <div className="space-y-1.5">
        <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">
          Paragraph 2 (Engineering Judgment &amp; Dependability)
        </label>
        <textarea
          rows={4}
          value={philosophyForm.paragraph2}
          onChange={(e) =>
            onChangeForm((prev) => ({
              ...prev,
              paragraph2: e.target.value,
            }))
          }
          required
          className="w-full px-4 py-3 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none resize-none leading-relaxed"
        />
      </div>

      {/* Colophon & Copyright */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[var(--outline-variant)]/40">
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">
            Colophon Stack Text
          </label>
          <input
            type="text"
            value={philosophyForm.footer_text}
            onChange={(e) =>
              onChangeForm((prev) => ({
                ...prev,
                footer_text: e.target.value,
              }))
            }
            className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-xs font-mono text-[var(--on-surface-variant)] focus:border-[var(--primary)] focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">
            Copyright Notice
          </label>
          <input
            type="text"
            value={philosophyForm.copyright}
            onChange={(e) =>
              onChangeForm((prev) => ({
                ...prev,
                copyright: e.target.value,
              }))
            }
            className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-xs font-mono text-[var(--on-surface-variant)] focus:border-[var(--primary)] focus:outline-none"
          />
        </div>
      </div>
    </form>
  );
}
