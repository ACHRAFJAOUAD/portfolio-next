import { getTranslations } from "next-intl/server";

const serviceKeys = ["webApps", "mobileApps", "websites", "automationAi"] as const;

export default async function Services() {
  const t = await getTranslations("services");

  return (
    <section id="services" className="bg-[#1e1e1e] px-4 py-12 sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <p className="mb-1 font-mono text-sm text-[#6a9955]">{t("label")}</p>
        <h2 dir="ltr" className="mb-10 font-mono text-2xl font-bold text-white">
          <span className="text-[#569cd6]">const</span>{" "}
          <span className="text-[#4ec9b0]">services</span>{" "}
          <span className="text-white">= {"{"}</span>
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {serviceKeys.map((key) => (
            <div
              key={key}
              className="rounded-lg border border-[#3c3c3c] bg-[#252526] p-6 transition-colors hover:border-[#569cd6]"
            >
              <h3 className="mb-2 font-mono text-[#4ec9b0] font-bold">{t(`items.${key}.title`)}:</h3>
              <p className="font-mono text-xs text-[#cccccc] leading-relaxed">{t(`items.${key}.desc`)}</p>
            </div>
          ))}
        </div>

        <p dir="ltr" className="mt-8 text-center font-mono text-2xl font-bold text-white">{"}"}</p>
      </div>
    </section>
  );
}
