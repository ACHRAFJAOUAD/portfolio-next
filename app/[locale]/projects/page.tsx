import { setRequestLocale } from "next-intl/server";
import Projects from "@/components/Projects";
import { getContent } from "@/data";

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
