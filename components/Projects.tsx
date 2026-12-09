"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import type { Project, ProjectCategory } from "@/data";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";

const categories: ProjectCategory[] = ["Web Apps", "Mobile Apps", "Websites", "Automation & AI"];

const categoryKey: Record<ProjectCategory, string> = {
  "Web Apps": "webApps",
  "Mobile Apps": "mobileApps",
  Websites: "websites",
  "Automation & AI": "automationAi",
};

const ALL = "all";
const isCategoryKey = (value: string): value is string =>
  value === ALL || categories.some((c) => categoryKey[c] === value);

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
  const [selected, setSelected] = useState<string>(
    initialCategory && isCategoryKey(initialCategory) ? initialCategory : ALL
  );

  useEffect(() => {
    const onPopState = () => {
      const param = new URLSearchParams(window.location.search).get("category") ?? ALL;
      setSelected(isCategoryKey(param) ? param : ALL);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const select = (key: string) => {
    const url = new URL(window.location.href);
    if (key === ALL) url.searchParams.delete("category");
    else url.searchParams.set("category", key);
    window.history.pushState(null, "", url.pathname + url.search);
    setSelected(key);
  };

  const filtered =
    selected === ALL
      ? projects
      : projects.filter((p) => categoryKey[p.category] === selected);

  const chips: { key: string; label: string }[] = [
    { key: ALL, label: t("all") },
    ...categories.map((c) => ({ key: categoryKey[c], label: t(`categories.${categoryKey[c]}`) })),
  ];

  return (
    <section id="projects" className="bg-[#1e1e1e] px-4 py-12 sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-1 font-mono text-sm text-[#6a9955]">{t("recentWork")}</p>
        <h2 dir="ltr" className="mb-8 font-mono text-2xl font-bold text-white">
          <span className="text-[#569cd6]">function</span>{" "}
          <span className="text-[#dcdcaa]">getProjects</span>
          <span className="text-white">() {"{"}</span>
        </h2>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={t("all")}>
          {chips.map((chip) => {
            const active = selected === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => select(chip.key)}
                aria-pressed={active}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                  active
                    ? "border-[#0e639c] bg-[#0e639c] text-white"
                    : "border-[#3c3c3c] bg-[#252526] text-[#858585] hover:border-[#569cd6] hover:text-white"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, i) => (
              <Reveal key={project.id} className="h-full" delay={Math.min(i, 5) * 70}>
                <ProjectCard project={project} images={projectImages[project.id] ?? []} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="font-mono text-sm text-[#858585]">{t("noProjects")}</p>
        )}

        <p dir="ltr" className="mt-8 text-center font-mono text-2xl font-bold text-white">{"}"}</p>
      </div>
    </section>
  );
}
