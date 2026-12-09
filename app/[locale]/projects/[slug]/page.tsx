import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { getAllCaseStudyParams, getProjectBySlug } from "@/lib/projects";
import { getProjectImages } from "@/lib/project-images";
import { alternatesFor } from "@/lib/seo";
import CaseStudy from "@/components/CaseStudy";

export function generateStaticParams() {
  const slugs = Array.from(new Set(getAllCaseStudyParams().map((p) => p.slug)));
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(locale, slug);
  if (!project) return {};

  const description = project.problem;

  return {
    title: project.title,
    description,
    alternates: alternatesFor(locale, `/projects/${slug}`),
    openGraph: {
      type: "article",
      title: project.title,
      description,
      url: `/${locale}/projects/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(locale, slug);
  if (!project || !project.caseStudy) notFound();

  const images = getProjectImages(project.id);

  return <CaseStudy project={project} images={images} />;
}
