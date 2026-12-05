import { getTranslations } from "next-intl/server";
import { Code, FolderGit2, Mail, User, Wrench } from "lucide-react";
import { Link } from "@/i18n/navigation";

const items = [
  { key: "about", href: "/about", Icon: User },
  { key: "skills", href: "/skills", Icon: Code },
  { key: "services", href: "/services", Icon: Wrench },
  { key: "projects", href: "/projects", Icon: FolderGit2 },
  { key: "contact", href: "/contact", Icon: Mail },
] as const;

export default async function Explore() {
  const t = await getTranslations("explore");

  return (
    <section id="explore" className="bg-[#1e1e1e] px-4 py-12 sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-1 font-mono text-sm text-[#6a9955]">{t("label")}</p>
        <h2 dir="ltr" className="mb-8 font-mono text-2xl font-bold text-white">
          <span className="text-[#569cd6]">export</span>{" "}
          <span className="text-[#c586c0]">default</span>{" "}
          <span className="text-[#4ec9b0]">pages</span>{" "}
          <span className="text-white">= {"{"}</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ key, href, Icon }) => (
            <Link
              key={key}
              href={href}
              className="group flex flex-col rounded-lg border border-[#3c3c3c] bg-[#252526] p-5 transition-colors hover:border-[#569cd6]"
            >
              <div className="mb-3 flex items-center gap-2">
                <Icon size={16} className="text-[#569cd6]" aria-hidden="true" />
                <h3 className="font-mono text-sm font-bold text-[#4ec9b0]">{t(`items.${key}.title`)}</h3>
              </div>
              <p className="mb-4 flex-1 font-mono text-xs leading-relaxed text-[#858585]">
                {t(`items.${key}.desc`)}
              </p>
              <span className="font-mono text-xs text-[#ce9178] transition-colors group-hover:text-white">
                {t("open")}
              </span>
            </Link>
          ))}
        </div>

        <p dir="ltr" className="mt-8 text-center font-mono text-2xl font-bold text-white">{"}"}</p>
      </div>
    </section>
  );
}
