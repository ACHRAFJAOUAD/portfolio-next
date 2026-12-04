import { setRequestLocale } from "next-intl/server";
import Projects from "@/components/Projects";
import { getContent } from "@/data";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Projects projects={getContent(locale).projects} />;
}
