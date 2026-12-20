"use client";

import { useState, useRef, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ExternalLink, FileText, ZoomIn } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/data";
import ImageSlider from "@/components/ImageSlider";
import Lightbox from "@/components/Lightbox";

const CARD_SIZES = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw";
const MAX_STACK = 5;

function GithubIcon({ size = 13 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.41 1.02.01 2.04.14 3 .41 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58C20.56 22.29 24 17.79 24 12.5 24 5.87 18.63.5 12 .5z" />
    </svg>
  );
}

function CardThumb({ project, images }: { project: Project; images: string[] }) {
  const t = useTranslations("a11y");
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);

  if (images.length > 1) {
    return <ImageSlider images={images} alt={project.title} />;
  }

  const src = images[0] ?? (project.image ? `/projects/${project.image}` : null);

  if (!src || failed) {
    return (
      <div className="relative aspect-video w-full bg-[#1e1e1e]">
        <Image src="/projects/default.svg" alt="" fill unoptimized sizes={CARD_SIZES} className="object-contain" />
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("openImage")}
        className="group/thumb relative block aspect-video w-full cursor-pointer overflow-hidden bg-[#1e1e1e] text-left"
      >
        <Image
          src={src}
          alt={project.title}
          fill
          sizes={CARD_SIZES}
          className="object-contain"
          onError={() => setFailed(true)}
        />
        <span className="absolute end-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-100 transition-opacity md:opacity-0 md:group-hover/thumb:opacity-100 md:group-focus-within/thumb:opacity-100">
          <ZoomIn size={16} aria-hidden="true" />
        </span>
      </button>
      {open && (
        <Lightbox images={[src]} index={0} onClose={() => setOpen(false)} onIndexChange={() => {}} alt={project.title} />
      )}
    </>
  );
}

/**
 * Renders the "Live demo" control: a plain link when there is a single
 * `liveUrl`, or a portalled dropdown when the project exposes multiple
 * labelled `links` (e.g. region-specific storefronts).
 */
function LiveLinks({ project }: { project: Project }) {
  const t = useTranslations("projects");
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const links = project.links ?? [];
  const btnClass =
    "inline-flex items-center gap-1 rounded border border-[#0e639c] bg-[#0e639c] px-2.5 py-1 font-mono text-xs text-white transition-colors hover:bg-[#1177bb] cursor-pointer";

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

    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !btnRef.current?.contains(target)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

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
          className={btnClass}
        >
          <ExternalLink size={13} aria-hidden="true" />
          {t("viewLive")}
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
                  className="block border-b border-[#3c3c3c] px-3 py-2 font-mono text-xs text-[#858585] transition-colors last:border-0 hover:bg-[#252526] hover:text-white"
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

  if (project.liveUrl) {
    return (
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" dir="ltr" className={btnClass}>
        <ExternalLink size={13} aria-hidden="true" />
        {t("viewLive")}
      </a>
    );
  }

  return null;
}

export default function ProjectCard({ project, images = [] }: { project: Project; images?: string[] }) {
  const t = useTranslations("projects");
  const [stackExpanded, setStackExpanded] = useState(false);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-[#3c3c3c] bg-[#252526] transition-colors hover:border-[#569cd6]">
      <CardThumb project={project} images={images} />

      <div className="flex flex-1 flex-col p-5">
        <p className="mb-3 font-mono text-xs leading-relaxed text-[#6a9955]">{`// ${project.problem}`}</p>
        <h3 className="mb-3 font-mono text-base font-bold text-[#4ec9b0]">{project.title}</h3>

        <div className="mb-4 flex flex-wrap gap-1">
          {(stackExpanded ? project.stack : project.stack.slice(0, MAX_STACK)).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#3c3c3c] bg-[#1e1e1e] px-2 py-0.5 font-mono text-xs text-[#569cd6]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > MAX_STACK && (
            <button
              type="button"
              onClick={() => setStackExpanded((v) => !v)}
              aria-expanded={stackExpanded}
              aria-label={stackExpanded ? t("showLessSkills") : t("showMoreSkills")}
              className="cursor-pointer rounded border border-[#3c3c3c] bg-[#1e1e1e] px-2 py-0.5 font-mono text-xs text-[#858585] transition-colors hover:border-[#569cd6] hover:text-[#569cd6]"
            >
              {stackExpanded ? "−" : `+${project.stack.length - MAX_STACK}`}
            </button>
          )}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
          <LiveLinks project={project} />

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-flex items-center gap-1 rounded border border-[#3c3c3c] px-2.5 py-1 font-mono text-xs text-[#cccccc] transition-colors hover:border-[#569cd6] hover:text-white"
            >
              <GithubIcon size={13} />
              {t("viewGithub")}
            </a>
          )}

          {project.caseStudy && (
            <Link
              href={`/projects/${project.slug}`}
              dir="ltr"
              className="inline-flex items-center gap-1 font-mono text-xs text-[#4ec9b0] transition-colors hover:text-white"
            >
              <FileText size={13} aria-hidden="true" />
              {t("caseStudy")}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
