import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero";
import { getContent } from "@/data";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <Hero content={getContent(locale)} />;
}
