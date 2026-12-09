import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

/**
 * Builds localized canonical + hreflang alternates for a locale-less path,
 * e.g. `alternatesFor("fr", "/about")` → `/fr/about` with `en`/`fr`/`ar`
 * alternates plus an `x-default` fallback.
 */
export function alternatesFor(locale: string, path = ""): Metadata["alternates"] {
  const suffix = path === "/" ? "" : path;
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = `/${l}${suffix}`;
  }
  languages["x-default"] = `/${routing.defaultLocale}${suffix}`;
  return {
    canonical: `/${locale}${suffix}`,
    languages,
  };
}
