import { getTranslations } from "next-intl/server";
import { profile } from "@/data";

export default async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="sticky bottom-0 z-40 flex w-full shrink-0 items-center justify-between bg-[#007acc] px-4 py-2 font-mono text-xs text-white">
      <div className="flex items-center gap-3">
        <span>{t("branch")}</span>
        <span className="hidden sm:inline">{t("noErrors")}</span>
      </div>
      <span className="hidden md:inline">© {new Date().getFullYear()} {profile.name} — {t("rights")}</span>
      <div className="flex items-center gap-3">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
        <span className="hidden sm:inline">{t("encoding")}</span>
      </div>
    </footer>
  );
}
