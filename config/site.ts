import type { Locale } from "@/i18n/routing";

/**
 * Single source of truth for the "Available for work" badge and the CV download.
 */
export interface AvailabilityConfig {
  /** Toggle the badge on/off everywhere (hero + navbar). */
  available: boolean;
  /** Badge text, editable per locale. */
  text: Record<Locale, string>;
}

export interface SiteConfig {
  availability: AvailabilityConfig;
  /** Resume PDF served from /public/resumes/, per locale. */
  resume: Record<Locale, string>;
  /** Where "Hire me" points to. */
  hireUrl: string;
}

export const siteConfig: SiteConfig = {
  availability: {
    available: true,
    text: {
      en: "Open to full-time, freelance & remote",
      fr: "Ouvert au CDI, freelance & télétravail",
      ar: "متاح للعمل بدوام كامل، كفريلانسر وعن بُعد",
    },
  },
  resume: {
    en: "/resumes/Achraf_Jawad_Resume_EN.pdf",
    fr: "/resumes/Achraf_Jawad_Resume_FR.pdf",
    ar: "/resumes/Achraf_Jawad_Resume_EN.pdf",
  },
  hireUrl: "/contact",
};

export function getAvailabilityText(locale: string): string {
  const l = (locale as Locale) in siteConfig.availability.text ? (locale as Locale) : "en";
  return siteConfig.availability.text[l];
}

export function getResumeUrl(locale: string): string {
  const l = (locale as Locale) in siteConfig.resume ? (locale as Locale) : "en";
  return siteConfig.resume[l];
}
