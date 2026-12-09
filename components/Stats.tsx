import { getTranslations } from "next-intl/server";
import type { PortfolioContent } from "@/data";

function parseStartDate(period: string): Date | null {
  const match = period.match(/^(\d{2})\/(\d{4})/);
  if (!match) return null;
  const month = parseInt(match[1], 10) - 1;
  const year = parseInt(match[2], 10);
  return new Date(year, month, 1);
}

function yearsOfExperience(content: PortfolioContent): number {
  const starts = content.experience
    .map((e) => parseStartDate(e.period))
    .filter((d): d is Date => d !== null);
  if (starts.length === 0) return 0;
  const earliest = new Date(Math.min(...starts.map((d) => d.getTime())));
  const now = new Date();
  const years =
    now.getFullYear() -
    earliest.getFullYear() -
    (now.getMonth() < earliest.getMonth() ||
    (now.getMonth() === earliest.getMonth() && now.getDate() < earliest.getDate())
      ? 1
      : 0);
  return Math.max(0, years);
}

function countTechnologies(content: PortfolioContent): number {
  const all = new Set<string>();
  content.skills.forEach((s) => s.stack.forEach((t) => all.add(t.name)));
  return all.size;
}

function countLanguages(content: PortfolioContent): number {
  const group = content.skills.find((s) => s.id === "1");
  return group ? group.stack.length : 0;
}

export default async function Stats({ content }: { content: PortfolioContent }) {
  const t = await getTranslations("stats");

  const items = [
    { value: String(content.projects.length), label: t("projects") },
    { value: String(yearsOfExperience(content)), label: t("years") },
    { value: String(countTechnologies(content)), label: t("technologies") },
    { value: String(countLanguages(content)), label: t("languages") },
  ];

  return (
    <section className="border-y border-[#3c3c3c] bg-[#1e1e1e] px-4 py-8 sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-6 text-center font-mono text-xs text-[#6a9955]">{t("label")}</p>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="text-center">
              <p className="font-mono text-3xl font-bold text-[#4ec9b0] sm:text-4xl">{item.value}</p>
              <p className="mt-1 font-mono text-xs text-[#858585]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
