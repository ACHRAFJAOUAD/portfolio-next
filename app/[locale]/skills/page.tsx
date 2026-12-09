import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Skills from "@/components/Skills";
import { getContent } from "@/data";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.pages.skills" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternatesFor(locale, "/skills"),
  };
}

export default async function SkillsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="flex items-center justify-center min-h-full">
      <Skills content={getContent(locale)} />
    </div>
  );
}
