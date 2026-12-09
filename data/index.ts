import type { Locale, PortfolioContent, Profile } from "./types";
import en from "./en";
import fr from "./fr";
import ar from "./ar";

export const profile: Profile = {
  name: "Jawad Achraf",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "jawad.achraf@email.com",
  github: "https://github.com/ACHRAFJAOUAD",
  linkedin: "https://www.linkedin.com/in/jawad-achraf-77b955271",
};

export const content: Record<Locale, PortfolioContent> = { en, fr, ar };

export function getContent(locale: string): PortfolioContent {
  return content[locale as Locale] ?? en;
}

export type {
  Locale,
  PortfolioContent,
  Profile,
  ExperienceItem,
  EducationItem,
  Skill,
  SkillLevel,
  SkillGroup,
  Project,
  ProjectLink,
  ProjectCategory,
  CaseStudyDetails,
} from "./types";
