import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getFeaturedProjects } from "@/lib/projects";
import { getProjectImagesMap } from "@/lib/project-images";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";

export default async function FeaturedProjects({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "featured" });
  const projects = getFeaturedProjects(locale).slice(0, 4);
  if (projects.length === 0) return null;

  const images = getProjectImagesMap(projects.map((p) => p.id));

  return (
    <section id="featured" className="border-y border-[#3c3c3c] bg-[#1e1e1e] px-4 py-12 sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-1 font-mono text-sm text-[#6a9955]">{t("label")}</p>
        <h2 dir="ltr" className="mb-8 font-mono text-2xl font-bold text-white">
          <span className="text-[#569cd6]">const</span>{" "}
          <span className="text-[#4ec9b0]">featured</span>{" "}
          <span className="text-white">= [</span>
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.id} className="h-full" delay={Math.min(i, 3) * 80}>
              <ProjectCard project={project} images={images[project.id] ?? []} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/projects"
            dir="ltr"
            className="font-mono text-sm rounded border border-[#3c3c3c] px-4 py-2 text-[#cccccc] transition-colors hover:border-[#569cd6] hover:text-white"
          >
            {t("viewAll")}
          </Link>
        </div>

        <p dir="ltr" className="mt-8 text-center font-mono text-2xl font-bold text-white">{"];"}</p>
      </div>
    </section>
  );
}
