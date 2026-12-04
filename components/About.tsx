import { getTranslations } from "next-intl/server";
import type { PortfolioContent } from "@/data";

const CERT_LINK =
  "https://www.credly.com/badges/e387628f-c114-4d6a-b44a-bdf61c508f70/linked_in_profile";

export default async function About({ content }: { content: PortfolioContent }) {
  const t = await getTranslations("about");

  return (
    <section id="about" className="py-12 px-4 sm:px-8 md:px-12 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-[#6a9955] text-sm mb-2">{t("whoami")}</p>
        <h2 dir="ltr" className="font-mono text-2xl font-bold text-white mb-8">
          <span className="text-[#c586c0]">class</span>{" "}
          <span className="text-[#4ec9b0]">Developer</span>{" "}
          <span className="text-white">{"{"}</span>
        </h2>

        <p className="font-mono text-sm text-[#6a9955] mb-10">{`/* ${content.bio} */`}</p>

        <p className="font-mono text-[#569cd6] text-xs mb-4">{t("experience")}</p>
        <div className="space-y-8 mb-12">
          {content.experience.map((exp) => (
            <div key={exp.id} className="border-l-2 border-[#3c3c3c] pl-4 sm:pl-5">
              <h3 className="font-mono text-[#4ec9b0] font-bold text-sm sm:text-base">{exp.title}</h3>
              <p className="font-mono text-xs text-[#858585] mb-2">
                {exp.company} • {exp.location} | {exp.period}
              </p>
              <ul className="space-y-1">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="font-mono text-xs text-[#cccccc]">
                    <span className="text-[#6a9955] me-2">→</span>{b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="font-mono text-[#569cd6] text-xs mb-4">{t("education")}</p>
        <div className="space-y-4 mb-12">
          {content.education.map((edu) => (
            <div key={edu.id} className="border-l-2 border-[#3c3c3c] pl-4 sm:pl-5">
              <h3 className="font-mono text-[#4ec9b0] text-sm font-bold">{edu.degree}</h3>
              <p className="font-mono text-xs text-[#858585]">
                {edu.school}, {edu.location} • {edu.year}
              </p>
            </div>
          ))}
        </div>

        <p className="font-mono text-[#569cd6] text-xs mb-4">{t("certifications")}</p>
        <div className="space-y-2 mb-12">
          {content.certifications.map((cert, i) => (
            <p key={i} className="font-mono text-xs text-[#ce9178]">
              <span className="text-[#6a9955] me-2">✓</span>
              {i === 0 ? (
                <a
                  href={CERT_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-2 transition-colors"
                >
                  {cert}
                </a>
              ) : cert}
            </p>
          ))}
        </div>

        <p className="font-mono text-[#569cd6] text-xs mb-4">{t("downloadResume")}</p>
        <div className="flex flex-wrap gap-4">
          <a
            href="/resumes/Achraf_Jawad_Resume_EN.pdf"
            download
            className="group font-mono text-xs px-4 py-2 border border-[#3c3c3c] hover:border-[#569cd6] transition-colors rounded flex items-center gap-2"
          >
            <span className="text-[#cccccc] group-hover:text-white transition-colors">
              {t("resumeEn")}
            </span>
          </a>
          <a
            href="/resumes/Achraf_Jawad_Resume_FR.pdf"
            download
            className="group font-mono text-xs px-4 py-2 border border-[#3c3c3c] hover:border-[#569cd6] transition-colors rounded flex items-center gap-2"
          >
            <span className="text-[#cccccc] group-hover:text-white transition-colors">
              {t("resumeFr")}
            </span>
          </a>
        </div>

        <p dir="ltr" className="font-mono text-2xl font-bold text-white mt-10 text-center">{"}"}</p>
      </div>
    </section>
  );
}
