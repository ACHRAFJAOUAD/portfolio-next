import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Services from "@/components/Services";
import { alternatesFor } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.pages.services" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: alternatesFor(locale, "/services"),
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Services />;
}
