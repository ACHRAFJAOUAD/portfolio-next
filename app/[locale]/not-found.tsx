import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="flex min-h-full flex-col items-center justify-center gap-4 bg-[#1e1e1e] px-4 py-20 text-center">
      <p dir="ltr" className="font-mono text-sm text-[#f44747]">{"// 404"}</p>
      <h1 className="font-mono text-2xl font-bold text-white sm:text-3xl">{t("title")}</h1>
      <p className="max-w-md font-mono text-sm text-[#858585]">{t("description")}</p>
      <Link
        href="/"
        className="font-mono text-sm text-[#569cd6] border border-[#3c3c3c] px-6 py-2 hover:border-[#569cd6] hover:text-white transition duration-200"
      >
        {t("backHome")}
      </Link>
    </section>
  );
}
