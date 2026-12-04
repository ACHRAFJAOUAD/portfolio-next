"use client";

import { useState, useRef, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { Project, ProjectCategory } from "@/data";

const categories: ProjectCategory[] = ["Web Apps", "Mobile Apps", "Websites", "Automation & AI"];

const categoryKey: Record<ProjectCategory, string> = {
  "Web Apps": "webApps",
  "Mobile Apps": "mobileApps",
  Websites: "websites",
  "Automation & AI": "automationAi",
};

function ProjectLinks({ project }: { project: Project }) {
  const t = useTranslations("projects");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  if (project.github) {
    return (
      <a href={project.github} target="_blank" rel="noopener noreferrer" dir="ltr"
        className="font-mono text-xs text-[#ce9178] hover:text-white transition-colors">
        {t("viewGithub")}
      </a>
    );
  }

  if (project.links && project.links.length > 0) {
    return (
      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen((v) => !v)}
          dir="ltr"
          className="font-mono text-xs text-[#ce9178] hover:text-white transition-colors flex items-center gap-1"
        >
          {t("viewLive")} {open ? "▲" : "▼"}
        </button>
        {open && (
          <div className="absolute bottom-full mb-1 start-0 bg-[#1e1e1e] border border-[#3c3c3c] rounded shadow-lg z-10 min-w-max">
            {project.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-mono text-xs px-3 py-2 text-[#858585] hover:text-white hover:bg-[#252526] transition-colors border-b border-[#3c3c3c] last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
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
}: {
  projects: Project[];
  initialCategory?: string;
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
                  className="bg-[#252526] border border-[#3c3c3c] rounded-lg p-5 hover:border-[#569cd6] transition-colors flex flex-col"
                >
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
