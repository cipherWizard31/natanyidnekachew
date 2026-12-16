"use client";

import type { CertificationData } from "../types";

interface Props {
  certificationsList: CertificationData[];
  certForm: CertificationData;
  selectedCertId: string | null;
  newCertSkill: string;
  isSaving: boolean;
  isUploadingImage?: boolean;
  onImageChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectCert: (cert: CertificationData) => void;
  onCreateNewCert: () => void;
  onDeleteCert: (id: string) => void;
  onChangeForm: (updater: (prev: CertificationData) => CertificationData) => void;
  onDiscard: () => void;
  onSubmit: (e: React.FormEvent) => void;
  setNewCertSkill: (val: string) => void;
  onAddCertSkill: () => void;
  onRemoveCertSkill: (skill: string) => void;
}

export default function CertificationsModule({
  certificationsList,
  certForm,
  selectedCertId,
  newCertSkill,
  isSaving,
  isUploadingImage,
  onImageChange,
  onSelectCert,
  onCreateNewCert,
  onDeleteCert,
  onChangeForm,
  onDiscard,
  onSubmit,
  setNewCertSkill,
  onAddCertSkill,
  onRemoveCertSkill,
}: Props) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-[var(--on-surface)]">Verified Credentials</h2>
            <span className="text-xs font-mono text-[var(--on-surface-variant)]">{certificationsList.length} entries</span>
          </div>
          <button
            type="button"
            onClick={onCreateNewCert}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[var(--surface-container)] hover:bg-[var(--outline-variant)] text-xs font-mono text-[var(--primary)] transition-colors border border-[var(--primary)]/30"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>New Cert</span>
          </button>
        </div>

        <div className="space-y-3">
          {certificationsList.map((cert) => {
            const isSelected = selectedCertId === cert.id;
            return (
              <div
                key={cert.id}
                onClick={() => onSelectCert(cert)}
                className={`p-4 rounded-sm transition-all cursor-pointer border ${isSelected
                  ? "bg-[var(--surface-container)] border-[var(--primary)]/40 shadow-[0_0_20px_-6px_rgba(94,234,212,0.15)]"
                  : "bg-[var(--surface-lowest)] border-[var(--outline-variant)]/40 hover:bg-[var(--surface-low)]"
                  }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[var(--primary)]/20 text-[var(--primary)]">
                      {cert.category.toUpperCase()}
                    </span>
                    <span className="text-xs font-mono text-[var(--on-surface-variant)]">{cert.year}</span>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-[var(--primary)]">
                    {cert.icon || "verified"}
                  </span>
                </div>

                <h4
                  className={`text-sm font-semibold transition-colors ${isSelected ? "text-[var(--primary)]" : "text-[var(--on-surface)]"
                    }`}
                >
                  {cert.title}
                </h4>

                <p className="text-xs text-[var(--on-surface-variant)] mt-0.5">{cert.issuer}</p>

                <div className="flex items-center justify-between mt-3 text-xs font-mono text-[var(--on-surface-variant)]">
                  <span className="truncate max-w-[200px] text-[#859490]">{cert.issuer}</span>
                  {certificationsList.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteCert(cert.id);
                      }}
                      className="text-red-400 hover:text-red-300 p-1"
                      title="Delete credential"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <form
        onSubmit={onSubmit}
        className="lg:col-span-7 p-6 md:p-8 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)]/60  space-y-6"
      >
        <div className="flex items-center justify-between border-b border-[var(--outline-variant)]/50 pb-4">
          <div>
            <span className="text-xs font-mono text-[var(--on-surface-variant)]">
              CREDENTIAL RECORD
            </span>
            <h3 className="text-lg font-semibold text-[var(--on-surface)]">
              Edit: {certForm.title || "Untitled Credential"}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Certification Title</label>
            <input
              type="text"
              value={certForm.title}
              onChange={(e) => onChangeForm((prev) => ({ ...prev, title: e.target.value }))}
              required
              className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Issuing Authority</label>
            <input
              type="text"
              value={certForm.issuer}
              onChange={(e) => onChangeForm((prev) => ({ ...prev, issuer: e.target.value }))}
              required
              className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Year Issued</label>
            <input
              type="text"
              value={certForm.year}
              onChange={(e) => onChangeForm((prev) => ({ ...prev, year: e.target.value }))}
              required
              className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm font-mono text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Category Tag</label>
            <input
              type="text"
              value={certForm.category}
              onChange={(e) => onChangeForm((prev) => ({ ...prev, category: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm font-mono text-[var(--primary)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Material Icon Name</label>
            <input
              type="text"
              value={certForm.icon}
              onChange={(e) => onChangeForm((prev) => ({ ...prev, icon: e.target.value }))}
              className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm font-mono text-[var(--primary)] focus:border-[var(--primary)] focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Official Registry Verification Link</label>
          <div className="flex gap-2">
            <input
              type="url"
              value={certForm.verify_url}
              onChange={(e) => onChangeForm((prev) => ({ ...prev, verify_url: e.target.value }))}
              required
              className="flex-1 px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm font-mono text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none"
            />
            <a
              href={certForm.verify_url}
              target="_blank"
              rel="noreferrer noopener"
              className="px-3.5 py-2 rounded-sm bg-[var(--surface-container)] hover:bg-[var(--outline-variant)] text-xs font-mono text-[var(--primary)] transition-colors flex items-center gap-1 shrink-0"
            >
              <span>Test ↗</span>
            </a>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Certificate Image</label>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="file"
              accept="image/*"
              onChange={onImageChange}
              disabled={isUploadingImage}
              className="text-xs font-mono text-[var(--on-surface-variant)] file:mr-3 file:py-1.5 file:px-3 file:rounded-sm file:border file:border-[var(--outline-variant)] file:bg-[var(--surface-low)] file:text-[var(--on-surface)] file:text-xs file:font-mono hover:file:border-[var(--primary)]"
            />
            {isUploadingImage && (
              <span className="text-xs font-mono text-[var(--primary)]">Uploading...</span>
            )}
          </div>
          {certForm.image_url && (
            <div className="mt-2 inline-flex items-center gap-3 p-2 rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-low)]">
              <img
                src={certForm.image_url}
                alt={certForm.title || "Certificate"}
                className="h-16 w-auto max-w-[160px] object-contain rounded-sm"
              />
              <button
                type="button"
                onClick={() => onChangeForm((prev) => ({ ...prev, image_url: "" }))}
                className="text-xs font-mono text-[var(--on-surface-variant)] hover:text-red-600"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Lightbox Verification Description</label>
          <textarea
            rows={3}
            value={certForm.description}
            onChange={(e) =>
              onChangeForm((prev) => ({
                ...prev,
                description: e.target.value,
              }))
            }
            required
            className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none resize-none leading-relaxed"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase block">
            Verified Competencies &amp; Syllabi
          </label>
          <div className="flex flex-wrap items-center gap-2 p-3 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)]">
            {certForm.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--surface-container)] text-xs font-mono text-[var(--primary)] border border-[var(--primary)]/30"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => onRemoveCertSkill(skill)}
                  className="hover:text-red-400"
                >
                  <span className="material-symbols-outlined text-[13px]">close</span>
                </button>
              </span>
            ))}

            <div className="inline-flex items-center gap-1">
              <input
                type="text"
                placeholder="Add competency..."
                value={newCertSkill}
                onChange={(e) => setNewCertSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    onAddCertSkill();
                  }
                }}
                className="bg-transparent text-xs font-mono text-[var(--on-surface)] px-2 py-1 focus:outline-none w-32"
              />
              <button
                type="button"
                onClick={onAddCertSkill}
                className="text-xs font-mono text-[var(--primary)] hover:underline"
              >
                + Add
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
