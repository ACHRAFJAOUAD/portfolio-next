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

/** Proficiency levels, rendered as translated labels in the UI. */
export type SkillLevel = "learning" | "intermediate" | "proficient" | "advanced";

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  id: string;
  title: string;
  stack: Skill[];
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

/**
 * Narrative sections shown on a project's case-study page.
 * All fields are required when `caseStudy` is true.
 */
export interface CaseStudyDetails {
  role: string;
  architecture: string;
  challenges: string;
  results: string;
}

export interface Project {
  /** Stable id, also used to discover screenshots in /public/projects/<id>/. */
  id: string;
  /** URL-friendly identifier used by /[locale]/projects/[slug]. */
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Full description used on cards and as the case-study overview. */
  description: string;
  /** One-line problem statement shown on the card. */
  problem: string;
  /** Short solution summary. */
  solution: string;
  /** Optional quantified outcome, e.g. "-40% processing time". */
  outcome?: string;
  stack: string[];
  /**
   * Optional thumbnail filename inside /public/projects/.
   * When omitted, the card discovers images in /public/projects/<id>/.
   */
  image?: string;
  /** Live demo / website URL. */
  liveUrl?: string;
  /** Public source repository URL. */
  githubUrl?: string;
  /** Extra labeled links (e.g. multi-region domains). */
  links?: ProjectLink[];
  /** Highlight on the home page. */
  featured: boolean;
  /** Whether a case-study page exists for this project. */
  caseStudy: boolean;
  /** Case-study narrative content. Required when `caseStudy` is true. */
  caseStudyDetails?: CaseStudyDetails;
}

export interface PortfolioContent {
  bio: string;
  skills: SkillGroup[];
  currentlyLearning: string[];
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
