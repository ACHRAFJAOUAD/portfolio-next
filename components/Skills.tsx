import { getTranslations } from "next-intl/server";
import type { PortfolioContent, SkillLevel } from "@/data";

const LEVEL_COLOR: Record<SkillLevel, string> = {
  advanced: "#4ec9b0",
  proficient: "#569cd6",
  intermediate: "#ce9178",
  learning: "#dcdcaa",
};

const LEVELS: SkillLevel[] = ["advanced", "proficient", "intermediate", "learning"];

export default async function Skills({ content }: { content: PortfolioContent }) {
  const t = await getTranslations("skills");

  return (
    <section id="skills" className="py-12 px-4 sm:px-8 md:px-12 lg:px-16 min-h-full">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <p className="font-mono text-[#6a9955] text-sm mb-1">{t("expertise")}</p>
          <h2 dir="ltr" className="font-mono text-2xl font-bold text-white">
            <span className="text-[#569cd6]">const</span>{" "}
            <span className="text-[#4ec9b0]">skills</span>{" "}
            <span className="text-white">= {"{"}</span>
          </h2>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <span className="font-mono text-xs text-[#6a9955]">{t("legend")}</span>
          {LEVELS.map((level) => (
            <span key={level} className="inline-flex items-center gap-1.5 font-mono text-xs text-[#858585]">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: LEVEL_COLOR[level] }}
                aria-hidden="true"
              />
              {t(`levels.${level}`)}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.skills.map((skill, i) => (
            <div
              key={skill.id}
              className="bg-[#252526] border border-[#3c3c3c] rounded-xl hover:border-[#569cd6] transition-colors shadow-lg shadow-black/40"
              style={{ padding: "2rem" }}
            >
              <p className="font-mono text-xs text-[#858585] mb-2">{`// ${String(i + 1).padStart(2, "0")}`}</p>
              <h3 className="font-mono text-[#4ec9b0] font-bold mb-4">{skill.title}:</h3>
              <div className="flex flex-wrap gap-2">
                {skill.stack.map((s) => (
                  <span
                    key={s.name}
                    className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1 bg-[#1e1e1e] text-[#ce9178] border border-[#3c3c3c] rounded-md"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: LEVEL_COLOR[s.level] }}
                      aria-hidden="true"
                    />
                    &quot;{s.name}&quot;
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <p className="font-mono text-sm text-[#6a9955] mb-3">{t("currentlyLearning")}</p>
          <div className="flex flex-wrap gap-2">
            {content.currentlyLearning.map((item) => (
              <span
                key={item}
                className="font-mono text-xs px-3 py-1 bg-[#252526] text-[#dcdcaa] border border-[#3c3c3c] rounded-md"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <p dir="ltr" className="font-mono text-2xl font-bold text-white mt-8 text-center">{"}"}</p>
      </div>
    </section>
  );
}
