"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("language");
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const labels: Record<string, string> = {
    en: t("en"),
    fr: t("fr"),
    ar: t("ar"),
  };

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  function select(next: string) {
    setOpen(false);
    if (next === locale) return;
    router.replace(pathname, { locale: next });
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t("menuLabel")}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex cursor-pointer items-center gap-1 rounded px-2 py-1 font-mono text-xs text-[#858585] transition-colors hover:bg-[#2a2d2e] hover:text-white"
      >
        <Globe size={16} />
        <span className="uppercase">{locale}</span>
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute end-0 top-full z-[60] mt-1 min-w-[10rem] overflow-hidden rounded border border-[#3c3c3c] bg-[#1e1e1e] shadow-lg"
        >
          {routing.locales.map((l) => (
            <button
              key={l}
              type="button"
              role="option"
              aria-selected={l === locale}
              onClick={() => select(l)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-start font-mono text-xs transition-colors hover:bg-[#252526] hover:text-white ${
                l === locale ? "text-[#569cd6]" : "text-[#858585]"
              }`}
            >
              <span>{labels[l]}</span>
              {l === locale && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
