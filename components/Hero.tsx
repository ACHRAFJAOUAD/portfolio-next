import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Mail } from "lucide-react";
import TypeWriter from "./TypeWriter";
import AvailabilityBadge from "./AvailabilityBadge";
import { profile, type PortfolioContent } from "@/data";
import { getAvailabilityText, getResumeUrl, siteConfig } from "@/config/site";

export default async function Hero({ content }: { content: PortfolioContent }) {
  const t = await getTranslations("hero");
  const locale = await getLocale();

  const json = JSON.stringify(
    {
      name: profile.name,
      role: t("role"),
      status: "open_to_work",
      location: t("location"),
      education: t("education"),
      skills: ["React", "Next.js", "Express.js", "Flutter", "Supabase", "n8n"],
      available: true,
    },
    null,
    2
  );

  return (
    <section id="hero" className="min-h-full flex items-center bg-[#1e1e1e] px-4 py-12 sm:px-8 md:px-12 lg:px-16">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          {siteConfig.availability.available && (
            <AvailabilityBadge text={getAvailabilityText(locale)} className="mb-4" />
          )}
          <p className="font-mono text-[#6a9955] text-sm mb-2">{t("greeting")}</p>
          <h1 dir="ltr" className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2">
            <span className="text-[#569cd6]">const</span>{" "}
            <span className="text-[#4ec9b0]">developer</span>{" "}
            <span className="text-white">=</span>
          </h1>
          <h2 dir="ltr" className="font-mono text-xl sm:text-2xl md:text-3xl text-[#ce9178] mb-4">
            &quot;{profile.name}&quot;
          </h2>
          <p dir="ltr" className="font-mono text-[#858585] text-sm mb-1">
            <span className="text-[#c586c0]">type</span>{" "}
            <span className="text-[#4ec9b0]">Role</span>{" "}
            <span className="text-white">=</span>{" "}
            <span className="text-[#ce9178]">&quot;{t("role")}&quot;</span>
          </p>
          <p className="font-mono text-[#6a9955] text-sm mt-4 mb-6">
            {`/* ${content.bio} */`}
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/contact" dir="ltr" className="btn font-mono text-sm bg-[#0e639c] hover:bg-[#1177bb] text-white rounded transition-colors">
              {t("hireMe")}
            </Link>
            <a href={getResumeUrl(locale)} download dir="ltr" className="btn font-mono text-sm border border-[#3c3c3c] hover:border-[#569cd6] text-[#cccccc] hover:text-white rounded transition-colors">
              {t("downloadCv")}
            </a>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("githubAria")}
              className="text-[#858585] hover:text-[#569cd6] transition-colors"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.41 1.02.01 2.04.14 3 .41 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58C20.56 22.29 24 17.79 24 12.5 24 5.87 18.63.5 12 .5z" />
              </svg>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("linkedinAria")}
              className="text-[#858585] hover:text-[#569cd6] transition-colors"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label={t("emailAria")}
              className="text-[#858585] hover:text-[#569cd6] transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="bg-[#252526] rounded-lg border border-[#3c3c3c] overflow-hidden shadow-2xl">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#2d2d2d] border-b border-[#3c3c3c]">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="font-mono text-xs text-[#858585] ms-2">{t("file")}</span>
          </div>
          <div dir="ltr" className="p-5 font-mono text-xs sm:text-sm leading-7 overflow-x-auto">
            <TypeWriter text={json} speed={18} />
          </div>
        </div>
      </div>
    </section>
  );
}
