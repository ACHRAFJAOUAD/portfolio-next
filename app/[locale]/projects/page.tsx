import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Projects from "@/components/Projects";
import { getContent } from "@/data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.pages.projects" });
  return { title: t("title"), description: t("description") };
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
  return <Projects projects={getContent(locale).projects} initialCategory={category} />;
}
