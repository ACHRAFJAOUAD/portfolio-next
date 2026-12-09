import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import FeaturedProjects from "@/components/FeaturedProjects";
import Explore from "@/components/Explore";
import { getContent } from "@/data";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getContent(locale);

  return (
    <>
      <Hero content={content} />
      <Stats content={content} />
      <FeaturedProjects locale={locale} />
      <Explore />
    </>
  );
}
