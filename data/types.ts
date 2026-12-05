import type { Locale } from "@/i18n/routing";

export type { Locale };

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  school: string;
  location: string;
  year: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  stack: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
}

export type ProjectCategory =
  | "Web Apps"
  | "Mobile Apps"
  | "Websites"
  | "Automation & AI";

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  github: string;
  link?: string;
  links?: ProjectLink[];
  category: ProjectCategory;
  /**
   * Optional thumbnail filename inside /public/projects/.
   * When omitted, the card tries /projects/<id>.png automatically.
   * No placeholder is rendered when the file is missing.
   */
  image?: string;
}

export interface PortfolioContent {
  bio: string;
  skills: SkillGroup[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  projects: Project[];
}

export interface Profile {
  name: string;
  email: string;
  github: string;
  linkedin: string;
}
