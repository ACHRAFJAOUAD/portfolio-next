"use client";

import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Project, ProjectCategory } from "@/data";
import ImageSlider from "@/components/ImageSlider";
import Lightbox from "@/components/Lightbox";
import { ZoomIn } from "lucide-react";

const categories: ProjectCategory[] = ["Web Apps", "Mobile Apps", "Websites", "Automation & AI"];

const categoryKey: Record<ProjectCategory, string> = {
  "Web Apps": "webApps",
  "Mobile Apps": "mobileApps",
  Websites: "websites",
  "Automation & AI": "automationAi",
};

function SingleThumb({ src, alt }: { src: string; alt?: string }) {
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  if (failed) {
    return (
      <div className="relative w-full aspect-video bg-[#1e1e1e]">
        <Image
          src="/projects/default.svg"
          alt=""
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open image preview"
        className="group relative block w-full aspect-video cursor-pointer overflow-hidden bg-[#1e1e1e] text-left"
      >
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain"
          onError={() => setFailed(true)}
        />
        <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
          <ZoomIn size={16} aria-hidden="true" />
        </span>
      </button>
      {open && (
        <Lightbox images={[src]} index={0} onClose={() => setOpen(false)} onIndexChange={() => {}} />
      )}
    </>
  );
}

function ProjectThumb({
  project,
  images,
}: {
  project: Project;
  images: string[];
}) {
  if (images.length > 1) {
    return <ImageSlider images={images} alt={project.title} />;
  }
  if (images.length === 1) {
    return <SingleThumb src={images[0]} alt={project.title} />;
  }
  const fallback = project.image ? `/projects/${project.image}` : `/projects/${project.id}.png`;
  return <SingleThumb src={fallback} alt={project.title} />;
}

function ProjectLinks({ project }: { project: Project }) {
  const t = useTranslations("projects");
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const links = project.links ?? [];

  useLayoutEffect(() => {
    if (!open) return;

    const place = () => {
      const btn = btnRef.current;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const menuW = menuRef.current?.offsetWidth ?? 0;
      const menuH = menuRef.current?.offsetHeight ?? 0;
      const gap = 6;
      const openUp = r.top - menuH - gap >= 0;
      const top = openUp ? r.top - menuH - gap : r.bottom + gap;
      const left = Math.max(12, Math.min(r.left, window.innerWidth - menuW - 12));
      setPos({ top, left });
    };

    place();

    function onDocClick(e: MouseEvent) {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !btnRef.current?.contains(target)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [open]);

  if (project.github) {
    return (
      <a href={project.github} target="_blank" rel="noopener noreferrer" dir="ltr"
        className="font-mono text-xs text-[#ce9178] hover:text-white transition-colors">
        {t("viewGithub")}
      </a>
    );
  }

  if (links.length > 0) {
    return (
      <>
        <button
          ref={btnRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          dir="ltr"
          aria-haspopup="menu"
          aria-expanded={open}
          className="font-mono text-xs text-[#ce9178] hover:text-white transition-colors flex items-center gap-1 cursor-pointer self-start"
        >
          {t("viewLive")} {open ? "▲" : "▼"}
        </button>
        {open &&
          createPortal(
            <div
              ref={menuRef}
              role="menu"
              dir="ltr"
              style={{
                position: "fixed",
                top: pos?.top ?? 0,
                left: pos?.left ?? 0,
                visibility: pos ? "visible" : "hidden",
              }}
              className="z-[90] min-w-max rounded border border-[#3c3c3c] bg-[#1e1e1e] shadow-lg"
            >
              {links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  className="block font-mono text-xs px-3 py-2 text-[#858585] hover:text-white hover:bg-[#252526] transition-colors border-b border-[#3c3c3c] last:border-0"
                >
                  {l.label}
                </a>
              ))}
            </div>,
            document.body
          )}
      </>
    );
  }

  if (project.link) {
    return (
      <a href={project.link} target="_blank" rel="noopener noreferrer" dir="ltr"
        className="font-mono text-xs text-[#ce9178] hover:text-white transition-colors">
        {t("viewLive")}
      </a>
    );
  }

  return null;
}

export default function Projects({
  projects,
  initialCategory,
  projectImages = {},
}: {
  projects: Project[];
  initialCategory?: string;
  projectImages?: Record<string, string[]>;
}) {
  const t = useTranslations("projects");
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | null>(
    categories.find((c) => categoryKey[c] === initialCategory) ?? null
  );

  useEffect(() => {
    const onPopState = () => {
      const param = new URLSearchParams(window.location.search).get("category");
      setSelectedCategory(categories.find((c) => categoryKey[c] === param) ?? null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const selectCategory = (category: ProjectCategory | null) => {
    const url = new URL(window.location.href);
    if (category) url.searchParams.set("category", categoryKey[category]);
    else url.searchParams.delete("category");
    window.history.pushState(null, "", url.pathname + url.search);
    setSelectedCategory(category);
  };

  const filteredProjects = selectedCategory
    ? projects.filter((p) => p.category === selectedCategory)
    : [];

  return (
    <section id="projects" className="py-12 px-4 sm:px-8 md:px-12 lg:px-16 bg-[#1e1e1e]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[#6a9955] text-sm mb-1">{t("recentWork")}</p>
        <h2 dir="ltr" className="font-mono text-2xl font-bold text-white mb-10">
          <span className="text-[#569cd6]">function</span>{" "}
          <span className="text-[#dcdcaa]">getProjects</span>
          <span className="text-white">() {"{"}</span>
        </h2>

        {!selectedCategory ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => selectCategory(category)}
                className="bg-[#252526] border border-[#3c3c3c] rounded-lg p-8 cursor-pointer hover:border-[#569cd6] transition-colors flex flex-col items-center justify-center text-center group"
              >
                <div className="font-mono text-[#4ec9b0] text-xl font-bold mb-2 group-hover:text-[#569cd6] transition-colors">
                  {t(`categories.${categoryKey[category]}`)}
                </div>
                <p className="font-mono text-xs text-[#6a9955]">
                  {t("viewCategory", { category: t(`categories.${categoryKey[category]}`).toLowerCase() })}
                </p>
              </button>
            ))}
          </div>
        ) : (
          <div>
            <button
              onClick={() => selectCategory(null)}
              dir="ltr"
              className="font-mono text-sm text-[#ce9178] hover:text-white transition-colors mb-6 flex items-center"
            >
              {t("returnToCategories")}
            </button>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProjects.map((project, i) => (
                <div
                  key={project.id}
                  className="bg-[#252526] border border-[#3c3c3c] rounded-lg overflow-hidden hover:border-[#569cd6] transition-colors flex flex-col"
                >
                  <ProjectThumb project={project} images={projectImages[project.id] ?? []} />
                  <div className="p-5 flex flex-col flex-1">
                    <p className="font-mono text-xs text-[#858585] mb-1">
                      project_{String(i + 1).padStart(2, "0")}.ts
                    </p>
                    <h3 className="font-mono text-[#4ec9b0] font-bold mb-2">{project.title}</h3>
                    <p className="font-mono text-xs text-[#6a9955] mb-4 flex-1">{`// ${project.description}`}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2 py-0.5 bg-[#1e1e1e] text-[#569cd6] border border-[#3c3c3c] rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <ProjectLinks project={project} />
                  </div>
                </div>
              ))}
              {filteredProjects.length === 0 && (
                <p className="font-mono text-[#858585] text-sm">{t("noProjects")}</p>
              )}
            </div>
          </div>
        )}

        <p dir="ltr" className="font-mono text-2xl font-bold text-white mt-8 text-center">{"}"}</p>
      </div>
    </section>
  );
}
