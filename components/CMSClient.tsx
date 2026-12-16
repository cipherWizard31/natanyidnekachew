"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type {
  AboutData,
  ProjectData,
  ExperienceData,
  CertificationData,
  SkillCategoryData,
  ArticleData,
  TestimonialData,
  SocialLinkData,
} from "@/lib/portfolio";
import AboutModule from "./cms/modules/AboutModule";
import ProjectsModule from "./cms/modules/ProjectsModule";
import ExperienceModule from "./cms/modules/ExperienceModule";
import CertificationsModule from "./cms/modules/CertificationsModule";
import SkillsModule from "./cms/modules/SkillsModule";
import TestimonialsModule from "./cms/modules/TestimonialsModule";
import type { CMSTab } from "./cms/types";

interface CMSClientProps {
  initialAbout: AboutData;
  initialSocialLinks?: SocialLinkData[];
  initialProjects: ProjectData[];
  initialExperiences: ExperienceData[];
  initialCertifications: CertificationData[];
  initialSkillCategories: SkillCategoryData[];
  initialArticles: ArticleData[];
  initialTestimonials?: TestimonialData[];
}

export default function CMSClient({
  initialAbout,
  initialSocialLinks = [],
  initialProjects,
  initialExperiences,
  initialCertifications,
  initialSkillCategories,
  initialArticles,
  initialTestimonials = [],
}: CMSClientProps) {
  // Navigation tab state
  const [activeTab, setActiveTab] = useState<CMSTab>("about");
  const [testimonialsList, setTestimonialsList] = useState<TestimonialData[]>(initialTestimonials);

  // About form state
  const [aboutData, setAboutData] = useState<AboutData>(initialAbout);
  const [socialLinks, setSocialLinks] = useState<SocialLinkData[]>(initialSocialLinks);
  const [isSavingAbout, setIsSavingAbout] = useState(false);

  // Projects state
  const [projectsList, setProjectsList] = useState<ProjectData[]>(initialProjects);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(
    initialProjects.length > 0 ? initialProjects[0].id : null
  );

  const selectedProject =
    projectsList.find((p) => p.id === selectedProjectId) ||
    projectsList[0] || {
      id: 0,
      title: "",
      url: "",
      description: "",
      stars: "0",
      forks: "0",
      skills: [],
      image_url: "/uploads/4866c795c48c7e8f3ffd46fe9e20876d.webp",
      image_alt: "",
      display_order: projectsList.length + 1,
    };

  const [projectForm, setProjectForm] = useState<ProjectData>(selectedProject);
  const [newProjectTag, setNewProjectTag] = useState("");
  const [isSavingProject, setIsSavingProject] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Experience state
  const [experiencesList, setExperiencesList] = useState<ExperienceData[]>(initialExperiences);
  const [selectedExperienceId, setSelectedExperienceId] = useState<number | null>(
    initialExperiences.length > 0 ? initialExperiences[0].id : null
  );

  const selectedExperience =
    experiencesList.find((e) => e.id === selectedExperienceId) ||
    experiencesList[0] || {
      id: 0,
      period: "2024 — PRESENT",
      role: "",
      company: "",
      company_url: "https://github.com/cipherWizard31",
      tagline: "",
      description: "",
      skills: [],
      display_order: experiencesList.length + 1,
    };

  const [experienceForm, setExperienceForm] = useState<ExperienceData>(selectedExperience);
  const [newExpSkill, setNewExpSkill] = useState("");
  const [isSavingExperience, setIsSavingExperience] = useState(false);

  // Certifications state
  const [certificationsList, setCertificationsList] = useState<CertificationData[]>(initialCertifications);
  const [selectedCertId, setSelectedCertId] = useState<string | null>(
    initialCertifications.length > 0 ? initialCertifications[0].id : null
  );

  const selectedCert =
    certificationsList.find((c) => c.id === selectedCertId) ||
    certificationsList[0] || {
      id: "new-cert",
      title: "",
      issuer: "",
      icon: "verified",
      year: "2024",
      date: "Oct 2024",
      category: "Cloud",
      status: "Active & Verified",
      verify_url: "https://linkedin.com",
      description: "",
      skills: [],
      display_order: certificationsList.length + 1,
    };

  const [certForm, setCertForm] = useState<CertificationData>(selectedCert);
  const [newCertSkill, setNewCertSkill] = useState("");
  const [isSavingCert, setIsSavingCert] = useState(false);

  // Skills & Technical Arsenal state
  const [skillCategoriesList, setSkillCategoriesList] = useState<SkillCategoryData[]>(initialSkillCategories);
  const [newCategoryTitle, setNewCategoryTitle] = useState("");
  const [newSkillInputs, setNewSkillInputs] = useState<Record<number, string>>({});
  const [isSavingSkills, setIsSavingSkills] = useState(false);

  // Articles state
  const [articlesList, setArticlesList] = useState<ArticleData[]>(initialArticles);
  const [newArticleForm, setNewArticleForm] = useState<Partial<ArticleData>>({
    title: "",
    publication: "Substack / Distributed Musings",
    url: "https://cipherwizard.substack.com",
    year: "2026",
    read_time: "7 min read",
  });
  const [isSavingArticles, setIsSavingArticles] = useState(false);



  // Toast
  const [toast, setToast] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // -------------------------------------------------------------
  // SKILLS & TECHNICAL ARSENAL HANDLERS
  // -------------------------------------------------------------
  const handleAddCategory = async () => {
    if (!newCategoryTitle.trim()) return;
    try {
      const res = await fetch("/api/cms/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newCategoryTitle.trim(),
          skills: [],
          display_order: skillCategoriesList.length + 1,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setNewCategoryTitle("");
        const refreshed = await (await fetch("/api/cms/skills")).json();
        if (refreshed.success) setSkillCategoriesList(refreshed.data);
        setToast({ type: "success", text: "New skill category created." });
      }
    } catch {
      setToast({ type: "error", text: "Failed to create category." });
    }
  };

  const handleAddSkillToCat = async (categoryId: number) => {
    const skillName = (newSkillInputs[categoryId] || "").trim();
    if (!skillName) return;

    const cat = skillCategoriesList.find((c) => c.id === categoryId);
    if (!cat) return;

    const updatedSkills = [...cat.skills, skillName];
    try {
      const res = await fetch("/api/cms/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...cat,
          skills: updatedSkills,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSkillCategoriesList((prev) =>
          prev.map((c) => (c.id === categoryId ? { ...c, skills: updatedSkills } : c))
        );
        setNewSkillInputs((prev) => ({ ...prev, [categoryId]: "" }));
        setToast({ type: "success", text: `Added "${skillName}" to ${cat.title}` });
      }
    } catch {
      setToast({ type: "error", text: "Failed to add skill." });
    }
  };

  const handleRemoveSkillFromCat = async (categoryId: number, skillName: string) => {
    const cat = skillCategoriesList.find((c) => c.id === categoryId);
    if (!cat) return;

    const updatedSkills = cat.skills.filter((s) => s !== skillName);
    try {
      const res = await fetch("/api/cms/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...cat,
          skills: updatedSkills,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSkillCategoriesList((prev) =>
          prev.map((c) => (c.id === categoryId ? { ...c, skills: updatedSkills } : c))
        );
        setToast({ type: "success", text: `Removed "${skillName}"` });
      }
    } catch {
      setToast({ type: "error", text: "Failed to remove skill." });
    }
  };

  const handleDeleteCategory = async (categoryId: number) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    try {
      const res = await fetch(`/api/cms/skills?id=${categoryId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setSkillCategoriesList((prev) => prev.filter((c) => c.id !== categoryId));
        setToast({ type: "success", text: "Skill category deleted." });
      }
    } catch {
      setToast({ type: "error", text: "Failed to delete category." });
    }
  };

  const refreshTestimonials = async () => {
    try {
      const res = await fetch("/api/cms/testimonials");
      const data = await res.json();
      if (data.success) {
        setTestimonialsList(data.data);
      }
    } catch {
      // ignore
    }
  };

  // -------------------------------------------------------------
  // WRITING & ARTICLES HANDLERS
  // -------------------------------------------------------------
  const handleSaveNewArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArticleForm.title?.trim()) return;

    setIsSavingArticles(true);
    try {
      const res = await fetch("/api/cms/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newArticleForm,
          display_order: articlesList.length + 1,
        }),
      });
      const data = await res.json();
      if (data.success) {
        const refreshed = await (await fetch("/api/cms/articles")).json();
        if (refreshed.success) setArticlesList(refreshed.data);
        setNewArticleForm({
          title: "",
          publication: "Substack / Distributed Musings",
          url: "https://cipherwizard.substack.com",
          year: `${new Date().getFullYear()}`,
          read_time: "7 min read",
        });
        setToast({ type: "success", text: "Article publication added!" });
      }
    } catch {
      setToast({ type: "error", text: "Failed to save article." });
    } finally {
      setIsSavingArticles(false);
    }
  };

  const handleDeleteArticle = async (id: number) => {
    if (!confirm("Delete this article entry?")) return;
    try {
      const res = await fetch(`/api/cms/articles?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setArticlesList((prev) => prev.filter((a) => a.id !== id));
        setToast({ type: "success", text: "Article removed." });
      }
    } catch {
      setToast({ type: "error", text: "Failed to delete article." });
    }
  };



  // -------------------------------------------------------------
  // CERTIFICATIONS HANDLERS
  // -------------------------------------------------------------
  const handleSelectCert = (cert: CertificationData) => {
    setSelectedCertId(cert.id);
    setCertForm(cert);
    setToast(null);
  };

  const handleCreateNewCert = () => {
    const newId = `cert-${Date.now()}`;
    const newCert: CertificationData = {
      id: newId,
      title: "New Verified Credential",
      issuer: "Certification Authority",
      icon: "workspace_premium",
      year: `${new Date().getFullYear()}`,
      date: `Jan ${new Date().getFullYear()}`,
      category: "Cloud",
      status: "Active & Verified",
      verify_url: "https://cp.certmetrics.com",
      description:
        "Validates technical proficiency in distributed architecture design, containerization, and security.",
      skills: ["Distributed Systems", "Cloud Architecture"],
      display_order: certificationsList.length + 1,
    };
    setSelectedCertId(newId);
    setCertForm(newCert);
    setToast({
      type: "success",
      text: "New credential draft created. Fill in details and click Save Credential.",
    });
  };

  const handleAddCertSkill = () => {
    const incoming = newCertSkill
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (incoming.length === 0) return;
    setCertForm((prev) => ({
      ...prev,
      skills: [...prev.skills, ...incoming.filter((s) => !prev.skills.includes(s))],
    }));
    setNewCertSkill("");
  };

  const handleRemoveCertSkill = (skillToRemove: string) => {
    setCertForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  const handleSaveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingCert(true);
    setToast(null);

    try {
      const res = await fetch("/api/cms/certifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(certForm),
      });
      const data = await res.json();
      if (data.success) {
        setToast({
          type: "success",
          text: "Certification saved and synced to SQLite database!",
        });

        const refreshedRes = await fetch("/api/cms/certifications");
        const refreshed = await refreshedRes.json();
        if (refreshed.success) {
          setCertificationsList(refreshed.data);
          const found = refreshed.data.find((c: CertificationData) => c.id === certForm.id);
          if (found) {
            setSelectedCertId(found.id);
            setCertForm(found);
          }
        }
      } else {
        setToast({ type: "error", text: data.error || "Failed to save certification." });
      }
    } catch {
      setToast({ type: "error", text: "Server error saving certification." });
    } finally {
      setIsSavingCert(false);
    }
  };

  const handleDeleteCert = async (id: string) => {
    if (!confirm("Are you sure you want to delete this credential?")) return;
    try {
      const res = await fetch(`/api/cms/certifications?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        const updated = certificationsList.filter((c) => c.id !== id);
        setCertificationsList(updated);
        if (updated.length > 0) {
          setSelectedCertId(updated[0].id);
          setCertForm(updated[0]);
        }
        setToast({ type: "success", text: "Certification deleted from database." });
      }
    } catch {
      setToast({ type: "error", text: "Failed to delete certification." });
    }
  };

  // -------------------------------------------------------------
  // EXPERIENCE HANDLERS
  // -------------------------------------------------------------
  const handleSelectExperience = (exp: ExperienceData) => {
    setSelectedExperienceId(exp.id);
    setExperienceForm(exp);
    setToast(null);
  };

  const handleCreateNewExperience = () => {
    const newExp: ExperienceData = {
      id: 0,
      period: "2024 — PRESENT",
      role: "Backend Engineer",
      company: "Tech Systems",
      company_url: "https://github.com/cipherWizard31",
      tagline: "High-Performance Systems & Distributed Architectures",
      description:
        "Spearheaded distributed backend services, asynchronous pipelines, and low-latency storage algorithms with zero downtime.",
      skills: ["Go", "Distributed Systems", "gRPC", "Docker"],
      display_order: experiencesList.length + 1,
    };
    setSelectedExperienceId(0);
    setExperienceForm(newExp);
    setToast({
      type: "success",
      text: "New experience role draft created.",
    });
  };

  const handleAddExpSkill = () => {
    if (!newExpSkill.trim()) return;
    if (!experienceForm.skills.includes(newExpSkill.trim())) {
      setExperienceForm((prev) => ({
        ...prev,
        skills: [...prev.skills, newExpSkill.trim()],
      }));
    }
    setNewExpSkill("");
  };

  const handleRemoveExpSkill = (skillToRemove: string) => {
    setExperienceForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skillToRemove),
    }));
  };

  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingExperience(true);
    setToast(null);

    try {
      const res = await fetch("/api/cms/experiences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(experienceForm),
      });
      const data = await res.json();
      if (data.success) {
        setToast({
          type: "success",
          text: "Experience role saved and synced to SQLite!",
        });

        const refreshed = await (await fetch("/api/cms/experiences")).json();
        if (refreshed.success) {
          setExperiencesList(refreshed.data);
          if (experienceForm.id === 0 && refreshed.data.length > 0) {
            const newlyAdded = refreshed.data[refreshed.data.length - 1];
            setSelectedExperienceId(newlyAdded.id);
            setExperienceForm(newlyAdded);
          }
        }
      }
    } catch {
      setToast({ type: "error", text: "Server error saving experience." });
    } finally {
      setIsSavingExperience(false);
    }
  };

  const handleDeleteExperience = async (id: number) => {
    if (!confirm("Are you sure you want to delete this role?")) return;
    try {
      const res = await fetch(`/api/cms/experiences?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setExperiencesList((prev) => prev.filter((e) => e.id !== id));
        setToast({ type: "success", text: "Role deleted." });
      }
    } catch {
      setToast({ type: "error", text: "Failed to delete role." });
    }
  };

  // -------------------------------------------------------------
  // PROJECT HANDLERS
  // -------------------------------------------------------------
  const handleSelectProject = (project: ProjectData) => {
    setSelectedProjectId(project.id);
    setProjectForm(project);
    setToast(null);
  };

  const handleCreateNewProject = () => {
    const newProj: ProjectData = {
      id: 0,
      title: "New Distributed System",
      url: "https://github.com/cipherWizard31",
      description: "Brief architecture summary of the high-throughput engine...",
      stars: "10+",
      forks: "2",
      skills: ["Go", "Distributed Systems"],
      image_url: "/uploads/4866c795c48c7e8f3ffd46fe9e20876d.webp",
      image_alt: "New project architecture",
      display_order: projectsList.length + 1,
      year: new Date().getFullYear().toString(),
      made_at: "",
    };
    setSelectedProjectId(0);
    setProjectForm(newProj);
    setToast({
      type: "success",
      text: "New project draft initialized.",
    });
  };

  const handleAddProjectTag = () => {
    const incoming = newProjectTag
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (incoming.length === 0) return;
    setProjectForm((prev) => ({
      ...prev,
      skills: [...prev.skills, ...incoming.filter((s) => !prev.skills.includes(s))],
    }));
    setNewProjectTag("");
  };

  const handleRemoveProjectTag = (tagToRemove: string) => {
    setProjectForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((t) => t !== tagToRemove),
    }));
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    setToast(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setProjectForm((prev) => ({
          ...prev,
          image_url: data.url,
        }));
        setToast({
          type: "success",
          text: `Image uploaded with hash name: ${data.fileName}`,
        });
      }
    } catch {
      setToast({ type: "error", text: "Error uploading image." });
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProject(true);
    setToast(null);

    try {
      const res = await fetch("/api/cms/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(projectForm),
      });
      const data = await res.json();
      if (data.success) {
        setToast({
          type: "success",
          text: "Project saved and synced to SQLite database!",
        });
        const refreshed = await (await fetch("/api/cms/projects")).json();
        if (refreshed.success) {
          setProjectsList(refreshed.data);
        }
      }
    } catch {
      setToast({ type: "error", text: "Server error saving project." });
    } finally {
      setIsSavingProject(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!confirm("Delete this project?")) return;
    try {
      const res = await fetch(`/api/cms/projects?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setProjectsList((prev) => {
          const updated = prev.filter((p) => p.id !== id);
          if (selectedProjectId === id) {
            const nextSelected = updated.length > 0 ? updated[0] : null;
            setSelectedProjectId(nextSelected ? nextSelected.id : null);
            if (nextSelected) {
              setProjectForm(nextSelected);
            }
          }
          return updated;
        });
        setToast({ type: "success", text: "Project deleted." });
      }
    } catch {
      setToast({ type: "error", text: "Failed to delete project." });
    }
  };

  // -------------------------------------------------------------
  // ABOUT HANDLER
  // -------------------------------------------------------------
  const handleCertImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingImage(true);
    setToast(null);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/cms/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) {
        setCertForm((prev) => ({ ...prev, image_url: data.url }));
        setToast({ type: "success", text: `Uploaded certificate image: ${data.url}` });
      } else {
        setToast({ type: "error", text: data.error || "Upload failed." });
      }
    } catch {
      setToast({ type: "error", text: "Upload failed." });
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingAbout(true);
    setToast(null);

    try {
      const res = await fetch("/api/cms/about", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...aboutData, socialLinks }),
      });
      const data = await res.json();
      if (data.success) {
        setToast({
          type: "success",
          text: "About section & telemetry saved to SQLite!",
        });
      }
    } catch {
      setToast({ type: "error", text: "Server error saving About section." });
    } finally {
      setIsSavingAbout(false);
    }
  };

  // Determine active save handler
  const currentSaveHandler =
    activeTab === "skills"
      ? (e: any) => e.preventDefault()
      : activeTab === "certifications"
        ? handleSaveCert
        : activeTab === "experience"
          ? handleSaveExperience
          : activeTab === "projects"
            ? handleSaveProject
            : handleSaveAbout;

  const currentSaveLoading =
    activeTab === "certifications"
      ? isSavingCert
      : activeTab === "experience"
        ? isSavingExperience
        : activeTab === "projects"
          ? isSavingProject
          : isSavingAbout;

  return (
    <div className="min-h-screen bg-[var(--surface)] text-[var(--on-surface)] font-sans antialiased flex flex-col lg:flex-row selection:bg-[var(--secondary-container)] selection:text-[var(--on-secondary-container)]">
      {/* Persistent Left Sidebar (240px on desktop, Stitch ChenCMS style) */}
      <aside className="w-full lg:w-[240px] lg:min-h-screen shrink-0 bg-[var(--surface-lowest)] border-b lg:border-b-0 lg:border-r border-[var(--outline-variant)] lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between z-40">
        <div>
          {/* Brand Header */}
          <div className="h-16 px-5 border-b border-[var(--outline-variant)] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 bg-[var(--primary)] inline-block rounded-none" aria-hidden="true" />
              <span className="font-display text-base font-semibold text-[var(--on-surface)] tracking-tight">
                NatanCMS
              </span>
              <span className="font-mono text-[11px] text-[var(--primary)] bg-[var(--secondary-container)] px-1.5 py-0.5 rounded-sm font-medium">
                Admin
              </span>
            </div>
            <div className="flex items-center gap-1.5 lg:hidden">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
              <span className="font-mono text-[11px] text-[var(--on-surface-variant)]">Live</span>
            </div>
          </div>

          {/* Vertical Module Navigation */}
          <nav className="flex lg:flex-col p-3 gap-1 overflow-x-auto lg:overflow-x-visible">
            <div className="hidden lg:block px-3 pt-4 pb-1">
              <span className="font-mono text-[11px] text-[var(--on-surface-variant)] uppercase tracking-wider">
                Content
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveTab("about");
                setToast(null);
              }}
              className={`apple-press px-3 py-2 rounded-sm text-sm font-medium transition-colors flex items-center gap-3 shrink-0 whitespace-nowrap ${activeTab === "about"
                  ? "bg-[var(--secondary-container)] text-[var(--on-secondary-container)]"
                  : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-low)] hover:text-[var(--on-surface)]"
                }`}
            >
              <span className="material-symbols-outlined text-[18px] shrink-0">badge</span>
              <span>About / Profile</span>
            </button>


            <button
              type="button"
              onClick={() => {
                setActiveTab("projects");
                setToast(null);
              }}
              className={`apple-press px-3 py-2 rounded-sm text-sm font-medium transition-colors flex items-center justify-between gap-3 shrink-0 whitespace-nowrap ${activeTab === "projects"
                  ? "bg-[var(--secondary-container)] text-[var(--on-secondary-container)]"
                  : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-low)] hover:text-[var(--on-surface)]"
                }`}
            >
              <span className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] shrink-0">folder_code</span>
                <span>Projects</span>
              </span>
              <span className="font-mono text-xs tabular-nums opacity-80">{projectsList.length}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("experience");
                setToast(null);
              }}
              className={`apple-press px-3 py-2 rounded-sm text-sm font-medium transition-colors flex items-center justify-between gap-3 shrink-0 whitespace-nowrap ${activeTab === "experience"
                  ? "bg-[var(--secondary-container)] text-[var(--on-secondary-container)]"
                  : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-low)] hover:text-[var(--on-surface)]"
                }`}
            >
              <span className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] shrink-0">history_edu</span>
                <span>Experience</span>
              </span>
              <span className="font-mono text-xs tabular-nums opacity-80">{experiencesList.length}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("certifications");
                setToast(null);
              }}
              className={`apple-press px-3 py-2 rounded-sm text-sm font-medium transition-colors flex items-center justify-between gap-3 shrink-0 whitespace-nowrap ${activeTab === "certifications"
                  ? "bg-[var(--secondary-container)] text-[var(--on-secondary-container)]"
                  : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-low)] hover:text-[var(--on-surface)]"
                }`}
            >
              <span className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] shrink-0">verified</span>
                <span>Certificates</span>
              </span>
              <span className="font-mono text-xs tabular-nums opacity-80">{certificationsList.length}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("skills");
                setToast(null);
              }}
              className={`apple-press px-3 py-2 rounded-sm text-sm font-medium transition-colors flex items-center gap-3 shrink-0 whitespace-nowrap ${activeTab === "skills"
                  ? "bg-[var(--secondary-container)] text-[var(--on-secondary-container)]"
                  : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-low)] hover:text-[var(--on-surface)]"
                }`}
            >
              <span className="material-symbols-outlined text-[18px] shrink-0">memory</span>
              <span>Tech Arsenal</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("testimonials");
                setToast(null);
                refreshTestimonials();
              }}
              className={`apple-press px-3 py-2 rounded-sm text-sm font-medium transition-colors flex items-center justify-between gap-3 shrink-0 whitespace-nowrap ${activeTab === "testimonials"
                  ? "bg-[var(--secondary-container)] text-[var(--on-secondary-container)]"
                  : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-low)] hover:text-[var(--on-surface)]"
                }`}
            >
              <span className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[18px] shrink-0">format_quote</span>
                <span>Testimonials</span>
              </span>
              <span className="flex items-center gap-1.5">
                {testimonialsList.filter((t) => t.status === "pending").length > 0 && (
                  <span className="px-1.5 py-0.5 rounded-sm bg-amber-500/20 text-amber-800 text-[10px] font-mono font-bold">
                    {testimonialsList.filter((t) => t.status === "pending").length}
                  </span>
                )}
                <span className="font-mono text-xs tabular-nums opacity-80">{testimonialsList.length}</span>
              </span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="hidden lg:flex flex-col border-t border-[var(--outline-variant)] p-3 gap-2">
          {activeTab !== "skills" && (
            <button
              onClick={currentSaveHandler}
              disabled={currentSaveLoading}
              type="button"
              className="apple-press w-full flex items-center justify-center gap-2 px-3 py-2 rounded-sm bg-[var(--primary)] hover:bg-[var(--primary-container)] text-[var(--on-primary)] text-xs font-mono font-medium transition-colors disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[16px]">
                {currentSaveLoading ? "sync" : "cloud_upload"}
              </span>
              <span>
                {currentSaveLoading
                  ? "Saving..."
                  : `Save ${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`}
              </span>
            </button>
          )}
          <Link
            href="/"
            target="_blank"
            className="apple-press flex items-center justify-between px-3 py-2 rounded-sm border border-[var(--outline-variant)] bg-[var(--surface-low)] text-xs font-medium text-[var(--primary)] hover:border-[var(--primary)] transition-colors"
          >
            <span>View Public Site</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">open_in_new</span>
          </Link>
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 min-w-0 max-w-6xl w-full mx-auto p-6 md:p-10">
        {/* Mobile Save Bar */}
        <div className="flex lg:hidden items-center justify-between gap-3 mb-6 pb-4 border-b border-[var(--border-subtle)]">
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            Module: <span className="text-[var(--text-primary)] font-semibold">{activeTab}</span>
          </span>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm text-xs font-mono text-[var(--text-secondary)] border border-[var(--border-subtle)] bg-[var(--bg-card)]"
            >
              <span>Live</span>
              <span className="material-symbols-outlined text-[14px]">north_east</span>
            </Link>
            {activeTab !== "skills" && (
              <button
                onClick={currentSaveHandler}
                disabled={currentSaveLoading}
                type="button"
                className="apple-press flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[var(--primary)] text-[var(--on-primary)] text-xs font-mono font-semibold disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[15px]">
                  {currentSaveLoading ? "sync" : "cloud_upload"}
                </span>
                <span>{currentSaveLoading ? "Saving..." : "Save"}</span>
              </button>
            )}
          </div>
        </div>
        {toast && (
          <div
            className={`mb-6 p-4 rounded-sm font-mono text-xs flex items-center justify-between border ${toast.type === "success"
              ? "bg-[var(--primary)]/10 text-[var(--primary)] border-[var(--primary)]/30"
              : "bg-red-950/40 text-red-300 border-red-800/40"
              }`}
          >
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                {toast.type === "success" ? "check_circle" : "error"}
              </span>
              <span>{toast.text}</span>
            </div>
            <button onClick={() => setToast(null)} className="text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]">
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        )}

        {/* ============================================================= */}
        {/* COMPARTMENTALIZED MODULE VIEWS                                */}
        {/* ============================================================= */}
        {activeTab === "about" && (
          <AboutModule
            aboutData={aboutData}
            initialAbout={initialAbout}
            socialLinks={socialLinks}
            onSocialLinksChange={setSocialLinks}
            isSaving={isSavingAbout}
            onChange={(updated) => setAboutData(updated)}
            onDiscard={() => {
              setAboutData(initialAbout);
              setSocialLinks(initialSocialLinks);
              setToast(null);
            }}
            onSubmit={handleSaveAbout}
          />
        )}

        {activeTab === "projects" && (
          <ProjectsModule
            projectsList={projectsList}
            projectForm={projectForm}
            selectedProjectId={selectedProjectId}
            newProjectTag={newProjectTag}
            isSaving={isSavingProject}
            isUploadingImage={isUploadingImage}
            onSelect={handleSelectProject}
            onCreate={handleCreateNewProject}
            onFormChange={(updated) => setProjectForm(updated)}
            onTagChange={(val) => setNewProjectTag(val)}
            onAddTag={handleAddProjectTag}
            onRemoveTag={handleRemoveProjectTag}
            onImageChange={handleImageFileChange}
            onSubmit={handleSaveProject}
            onDiscard={() => {
              const orig = projectsList.find((p) => p.id === selectedProjectId);
              if (orig) setProjectForm(orig);
              setToast(null);
            }}
            onDelete={handleDeleteProject}
          />
        )}

        {activeTab === "experience" && (
          <ExperienceModule
            experiencesList={experiencesList}
            experienceForm={experienceForm}
            selectedExperienceId={selectedExperienceId}
            newExpSkill={newExpSkill}
            isSaving={isSavingExperience}
            onSelect={handleSelectExperience}
            onCreate={handleCreateNewExperience}
            onFormChange={(updated) => setExperienceForm(updated)}
            onSkillInputChange={(val) => setNewExpSkill(val)}
            onAddSkill={handleAddExpSkill}
            onRemoveSkill={handleRemoveExpSkill}
            onSubmit={handleSaveExperience}
            onDiscard={() => {
              const orig = experiencesList.find((e) => e.id === selectedExperienceId);
              if (orig) setExperienceForm(orig);
              setToast(null);
            }}
            onDelete={handleDeleteExperience}
          />
        )}

        {activeTab === "certifications" && (
          <CertificationsModule
            certificationsList={certificationsList}
            certForm={certForm}
            selectedCertId={selectedCertId}
            newCertSkill={newCertSkill}
            isSaving={isSavingCert}
            isUploadingImage={isUploadingImage}
            onImageChange={handleCertImageFileChange}
            onSelectCert={handleSelectCert}
            onCreateNewCert={handleCreateNewCert}
            onDeleteCert={handleDeleteCert}
            onChangeForm={setCertForm}
            onDiscard={() => {
              const orig = certificationsList.find((c) => c.id === selectedCertId);
              if (orig) setCertForm(orig);
              setToast(null);
            }}
            onSubmit={handleSaveCert}
            setNewCertSkill={setNewCertSkill}
            onAddCertSkill={handleAddCertSkill}
            onRemoveCertSkill={handleRemoveCertSkill}
          />
        )}

        {activeTab === "skills" && (
          <SkillsModule
            skillCategoriesList={skillCategoriesList}
            newCategoryTitle={newCategoryTitle}
            newSkillInputs={newSkillInputs}
            articlesList={articlesList}
            newArticleForm={newArticleForm}
            isSavingArticles={isSavingArticles}
            setNewCategoryTitle={setNewCategoryTitle}
            setNewSkillInputs={setNewSkillInputs}
            setNewArticleForm={setNewArticleForm}
            onAddCategory={handleAddCategory}
            onDeleteCategory={handleDeleteCategory}
            onAddSkillToCat={handleAddSkillToCat}
            onRemoveSkillFromCat={handleRemoveSkillFromCat}
            onSaveNewArticle={handleSaveNewArticle}
            onDeleteArticle={handleDeleteArticle}
          />
        )}



        {activeTab === "testimonials" && (
          <TestimonialsModule
            testimonials={testimonialsList}
            onRefresh={refreshTestimonials}
            setToast={setToast}
          />
        )}
      </main>
    </div>
  );
}
