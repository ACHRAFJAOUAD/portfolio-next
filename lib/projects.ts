import { content, getContent } from "@/data";
import type { Locale, Project } from "@/data";
import { routing } from "@/i18n/routing";

/** All projects for a locale. */
export function getProjects(locale: string): Project[] {
  return getContent(locale).projects;
}

/** Projects flagged `featured`, in source order. */
export function getFeaturedProjects(locale: string): Project[] {
  return getProjects(locale).filter((p) => p.featured);
}

/** Find a project by its slug. */
export function getProjectBySlug(locale: string, slug: string): Project | undefined {
  return getProjects(locale).find((p) => p.slug === slug);
}

/** Every `{ locale, slug }` pair for case-study pages, across all locales. */
export function getAllCaseStudyParams(): { locale: Locale; slug: string }[] {
  return routing.locales.flatMap((locale) =>
    content[locale].projects
      .filter((p) => p.caseStudy)
      .map((p) => ({ locale, slug: p.slug }))
  );
}
