"use client";

import Image from "next/image";
import type { ProjectData } from "../types";

interface Props {
  projectsList: ProjectData[];
  projectForm: ProjectData;
  selectedProjectId: number | null;
  newProjectTag: string;
  isSaving: boolean;
  isUploadingImage: boolean;
  onSelect: (p: ProjectData) => void;
  onCreate: () => void;
  onFormChange: (updated: ProjectData) => void;
  onTagChange: (val: string) => void;
  onAddTag: () => void;
  onRemoveTag: (tag: string) => void;
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onDiscard: () => void;
  onDelete: (id: number) => void;
}

export default function ProjectsModule({
  projectsList,
  projectForm,
  selectedProjectId,
  newProjectTag,
  isSaving,
  isUploadingImage,
  onSelect,
  onCreate,
  onFormChange,
  onTagChange,
  onAddTag,
  onRemoveTag,
  onImageChange,
  onSubmit,
  onDiscard,
  onDelete,
}: Props) {
  const inputCls =
    "w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* ── Sidebar list ─────────────────────────────────────────── */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-[var(--on-surface)]">Systems &amp; Repositories</h2>
            <span className="text-xs font-mono text-[var(--on-surface-variant)]">{projectsList.length} entries</span>
          </div>
          <button
            type="button"
            onClick={onCreate}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-[var(--surface-container)] hover:bg-[var(--outline-variant)] text-xs font-mono text-[var(--primary)] transition-colors border border-[var(--primary)]/30"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>New Project</span>
          </button>
        </div>

        <div className="space-y-3">
          {projectsList.map((project) => {
            const isSelected = selectedProjectId === project.id;
            return (
              <div
                key={project.id}
                onClick={() => onSelect(project)}
                className={`p-4 rounded-sm transition-all cursor-pointer border ${isSelected
                    ? "bg-[var(--surface-container)] border-[var(--primary)]/40 shadow-[0_0_20px_-6px_rgba(94,234,212,0.15)]"
                    : "bg-[var(--surface-lowest)] border-[var(--outline-variant)]/40 hover:bg-[var(--surface-low)]"
                  }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono text-[var(--primary)] bg-[var(--primary)]/10 border border-[var(--primary)]/20 font-medium">
                      {project.skills[0] || "SYSTEM"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[var(--on-surface-variant)]">
                    <span>★ {project.stars}</span>
                    <span className="flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[13px] text-[var(--primary)]">group</span>
                      {project.forks}
                    </span>
                  </div>
                </div>

                <h4 className={`text-sm font-semibold transition-colors ${isSelected ? "text-[var(--primary)]" : "text-[var(--on-surface)]"}`}>
                  {project.title}
                </h4>
                <p className="text-xs text-[var(--on-surface-variant)] mt-1 line-clamp-2">{project.description}</p>

                <div className="flex items-center justify-between mt-3 text-xs font-mono text-[var(--on-surface-variant)]">
                  <span className="truncate max-w-[200px] text-[#859490]">{project.url}</span>
                  {projectsList.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); onDelete(project.id); }}
                      className="text-red-400 hover:text-red-300 p-1 rounded hover:bg-red-950/30 transition-colors"
                      title="Delete project"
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

      {/* ── Edit form ─────────────────────────────────────────────── */}
      <form
        onSubmit={onSubmit}
        className="lg:col-span-7 p-6 md:p-8 rounded-sm bg-[var(--surface-lowest)] border border-[var(--outline-variant)]/60  space-y-6"
      >
        <div className="flex items-center justify-between border-b border-[var(--outline-variant)]/50 pb-4">
          <div>
            <span className="text-xs font-mono text-[var(--on-surface-variant)]">
              {projectForm.id === 0 ? "NEW PROJECT ENTRY" : "PROJECT SPECIFICATION"}
            </span>
            <h3 className="text-lg font-semibold text-[var(--on-surface)]">
              Edit: {projectForm.title || "Untitled Project"}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={onDiscard}
              className="px-3.5 py-1.5 rounded-sm border border-[var(--outline-variant)] hover:bg-[var(--surface-low)] text-xs font-mono text-[var(--on-surface)] transition-colors">
              Discard
            </button>
            <button type="submit" disabled={isSaving}
              className="px-4 py-1.5 rounded-sm bg-[var(--primary)] text-[var(--on-primary)] text-xs font-mono font-semibold hover:bg-[var(--primary-container)] transition-all disabled:opacity-50">
              {isSaving ? "Saving..." : "Save Project"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Project Title</label>
            <input type="text" value={projectForm.title} required className={inputCls}
              onChange={(e) => onFormChange({ ...projectForm, title: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Repository Link</label>
            <input type="url" value={projectForm.url} required className={`${inputCls} font-mono`}
              onChange={(e) => onFormChange({ ...projectForm, url: e.target.value })} />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Architecture Description</label>
          <textarea rows={3} value={projectForm.description} required
            className="w-full px-3.5 py-2 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] text-sm text-[var(--on-surface)] focus:border-[var(--primary)] focus:outline-none resize-none"
            onChange={(e) => onFormChange({ ...projectForm, description: e.target.value })} />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Year (Archive)</label>
            <input type="text" placeholder="2024" value={projectForm.year || ""} className={`${inputCls} font-mono`}
              onChange={(e) => onFormChange({ ...projectForm, year: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Made at (Archive)</label>
            <input type="text" placeholder="e.g. Upstatement / Personal" value={projectForm.made_at || ""} className={inputCls}
              onChange={(e) => onFormChange({ ...projectForm, made_at: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">GitHub Stars</label>
            <input type="text" value={projectForm.stars} className={`${inputCls} font-mono`}
              onChange={(e) => onFormChange({ ...projectForm, stars: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase">Users / Metric</label>
            <input type="text" placeholder="e.g. 50K+" value={projectForm.forks} className={`${inputCls} font-mono`}
              onChange={(e) => onFormChange({ ...projectForm, forks: e.target.value })} />
          </div>
        </div>

        {/* Technologies tag pill input */}
        <div className="space-y-2">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase block">Technologies &amp; Tags</label>
          <div className="flex flex-wrap items-center gap-2 p-3 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)]">
            {projectForm.skills.map((skill) => (
              <span key={skill}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[var(--surface-container)] text-xs font-mono text-[var(--primary)] border border-[var(--primary)]/30">
                <span>{skill}</span>
                <button type="button" onClick={() => onRemoveTag(skill)} className="hover:text-red-400">
                  <span className="material-symbols-outlined text-[13px]">close</span>
                </button>
              </span>
            ))}
            <div className="inline-flex items-center gap-1">
              <input type="text" placeholder="Add tag..." value={newProjectTag}
                onChange={(e) => onTagChange(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onAddTag(); } }}
                className="bg-transparent text-xs font-mono text-[var(--on-surface)] px-2 py-1 focus:outline-none w-24" />
              <button type="button" onClick={onAddTag} className="text-xs font-mono text-[var(--primary)] hover:underline">
                + Add
              </button>
            </div>
          </div>
        </div>

        {/* Image upload */}
        <div className="space-y-2 pt-2 border-t border-[var(--outline-variant)]/40">
          <label className="text-xs font-mono text-[var(--on-surface-variant)] uppercase block">
            Project Thumbnail (Hashed Storage)
          </label>
          <div className="p-4 rounded-sm bg-[var(--surface)] border border-[var(--outline-variant)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative w-20 h-14 rounded-sm bg-[var(--surface-container)] border border-[var(--outline-variant)] overflow-hidden shrink-0">
                <Image
                  src={projectForm.image_url}
                  alt={projectForm.image_alt || projectForm.title}
                  width={80}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-xs font-mono text-[var(--on-surface)] truncate max-w-[240px]">
                  {projectForm.image_url}
                </div>
                <div className="text-[11px] font-mono text-[var(--on-surface-variant)]">
                  Stored with random hash in /public/uploads/
                </div>
              </div>
            </div>
            <label className="cursor-pointer px-3.5 py-1.5 rounded-sm bg-[var(--surface-container)] hover:bg-[var(--outline-variant)] text-xs font-mono text-[#e2e8f0] transition-colors border border-[var(--outline-variant)]">
              <span>{isUploadingImage ? "Hashing & Uploading..." : "Replace File"}</span>
              <input type="file" accept="image/*" onChange={onImageChange}
                className="hidden" disabled={isUploadingImage} />
            </label>
          </div>
        </div>
      </form>
    </div>
  );
}
