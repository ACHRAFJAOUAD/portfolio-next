"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ExternalLink, ArrowLeft, FileText } from "lucide-react";
import type { Project, ProjectCategory } from "@/data";
import Lightbox from "@/components/Lightbox";
import Reveal from "@/components/Reveal";

const categoryKey: Record<ProjectCategory, string> = {
  "Web Apps": "webApps",
  "Mobile Apps": "mobileApps",
  Websites: "websites",
  "Automation & AI": "automationAi",
};

const GALLERY_SIZES = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px";

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="mb-10">
      <section>
        <h2 className="mb-3 font-mono text-lg font-bold text-[#4ec9b0]">{`// ${label}`}</h2>
        <div className="space-y-3 font-mono text-sm leading-relaxed text-[#cccccc]">{children}</div>
      </section>
    </Reveal>
  );
}

function ScreenshotGallery({ images }: { images: string[] }) {
  const t = useTranslations("caseStudy");
  const [index, setIndex] = useState<number | null>(null);

  if (images.length === 0) {
    return <p className="font-mono text-xs text-[#858585]">{t("noScreenshots")}</p>;
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Open screenshot ${i + 1}`}
            className="group relative aspect-video cursor-pointer overflow-hidden rounded border border-[#3c3c3c] bg-[#1e1e1e] transition-colors hover:border-[#569cd6]"
          >
            <Image src={src} alt="" fill unoptimized sizes={GALLERY_SIZES} className="object-contain" />
          </button>
        ))}
      </div>
      {index !== null && (
        <Lightbox images={images} index={index} onClose={() => setIndex(null)} onIndexChange={setIndex} />
      )}
    </>
  );
}

export default function CaseStudy({ project, images }: { project: Project; images: string[] }) {
  const t = useTranslations("caseStudy");
  const tp = useTranslations("projects");
  const cs = project.caseStudyDetails;

  const liveLinks = project.links ?? [];

  return (
    <article className="bg-[#1e1e1e] px-4 py-12 sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/projects"
          dir="ltr"
          className="mb-8 inline-flex items-center gap-1 font-mono text-sm text-[#ce9178] transition-colors hover:text-white"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {t("back")}
        </Link>

        <p className="mb-1 font-mono text-sm text-[#6a9955]">{t("label")}</p>
        <h1 dir="ltr" className="font-mono text-2xl font-bold text-white sm:text-3xl">
          <span className="text-[#569cd6]">const</span>{" "}
          <span className="text-[#4ec9b0]">{project.title}</span>{" "}
          <span className="text-white">= {"{"}</span>
        </h1>
        <p className="mb-8 mt-2 font-mono text-xs text-[#858585]">
          {`// ${tp(`categories.${categoryKey[project.category]}`)}`}
        </p>

        <Section label={t("overview")}>
          <p>{project.description}</p>
        </Section>

        <Section label={t("problem")}>
          <p>{project.problem}</p>
        </Section>

        {cs?.role && (
          <Section label={t("role")}>
            <p>{cs.role}</p>
          </Section>
        )}

        <Section label={t("stack")}>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#3c3c3c] bg-[#252526] px-3 py-1 font-mono text-xs text-[#569cd6]"
              >
                {tech}
              </span>
            ))}
          </div>
        </Section>

        {cs?.architecture && (
          <Section label={t("architecture")}>
            <p>{cs.architecture}</p>
          </Section>
        )}

        {cs?.challenges && (
          <Section label={t("challenges")}>
            <p>{cs.challenges}</p>
          </Section>
        )}

        {cs?.results && (
          <Section label={t("results")}>
            <p>{cs.results}</p>
            {project.outcome && <p className="text-[#4ec9b0]">{`// ${project.outcome}`}</p>}
          </Section>
        )}

        <Section label={t("screenshots")}>
          <ScreenshotGallery images={images} />
        </Section>

        <Section label={t("links")}>
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-flex items-center gap-1.5 rounded border border-[#0e639c] bg-[#0e639c] px-3 py-1.5 font-mono text-xs text-white transition-colors hover:bg-[#1177bb]"
              >
                <ExternalLink size={13} aria-hidden="true" />
                {t("visitLive")}
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-flex items-center gap-1.5 rounded border border-[#3c3c3c] px-3 py-1.5 font-mono text-xs text-[#cccccc] transition-colors hover:border-[#569cd6] hover:text-white"
              >
                <FileText size={13} aria-hidden="true" />
                {t("viewCode")}
              </a>
            )}
            {liveLinks.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="inline-flex items-center gap-1.5 rounded border border-[#3c3c3c] px-3 py-1.5 font-mono text-xs text-[#ce9178] transition-colors hover:border-[#569cd6] hover:text-white"
              >
                {l.label}
              </a>
            ))}
            {!project.liveUrl && !project.githubUrl && liveLinks.length === 0 && (
              <p className="font-mono text-xs text-[#858585]">{t("noLinks")}</p>
            )}
          </div>
        </Section>

        <p dir="ltr" className="mt-4 text-center font-mono text-2xl font-bold text-white">{"}"}</p>
      </div>
    </article>
  );
}
