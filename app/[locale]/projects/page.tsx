import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Projects from "@/components/Projects";
import { getContent } from "@/data";
import { getProjectImagesMap } from "@/lib/project-images";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.pages.projects" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternatesFor(locale, "/projects"),
  };
}

export default async function ProjectsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { category } = await searchParams;
  const projects = getContent(locale).projects;
  const projectImages = getProjectImagesMap(projects.map((p) => p.id));
  return (
    <Projects
      projects={projects}
      initialCategory={category}
      projectImages={projectImages}
    />
  );
}
