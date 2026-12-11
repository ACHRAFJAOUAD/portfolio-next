"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import AvailabilityBadge from "./AvailabilityBadge";
import { getAvailabilityText, siteConfig } from "@/config/site";

const navItems = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "skills", href: "/skills" },
  { key: "services", href: "/services" },
  { key: "projects", href: "/projects" },
  { key: "contact", href: "/contact" },
] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = pathname === "/" ? "home" : pathname.replace(/^\//, "").split("/")[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full shrink-0 border-b border-[#3c3c3c] bg-[#1e1e1e]">
        <div className="flex h-12 w-full items-center justify-between px-4 sm:px-6">
          <Link href="/" className="text-[#569cd6] font-mono text-sm font-bold whitespace-nowrap">
            &gt;_ jawad.achraf
          </Link>

          <div className="flex items-center gap-2">
            {siteConfig.availability.available && (
              <span className="hidden xl:block">
                <AvailabilityBadge text={getAvailabilityText(locale)} />
              </span>
            )}
            <div className="hidden md:flex items-center gap-1 lg:gap-2">
              {navItems.map((l) => (
                <Link
                  key={l.key}
                  href={l.href}
                  className={`px-2.5 lg:px-4 py-1 font-mono text-xs border-t-2 transition-colors whitespace-nowrap ${
                    active === l.key
                      ? "border-[#569cd6] bg-[#252526] text-white"
                      : "border-transparent text-[#858585] hover:text-[#cccccc] hover:bg-[#2a2d2e]"
                  }`}
                >
                  {t(l.key)}
                </Link>
              ))}
            </div>

            <LanguageSwitcher />

            <button
              className="md:hidden text-[#858585] hover:text-white p-2"
              onClick={() => setOpen(true)}
              aria-label={t("openMenu")}
              aria-expanded={open}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Fullscreen overlay */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-[100] bg-[#1e1e1e] flex flex-col transition-all duration-300 md:hidden ${
          open ? "visible opacity-100 pointer-events-auto translate-y-0" : "invisible opacity-0 pointer-events-none -translate-y-4"
        }`}
      >
        <div className="flex items-center justify-between px-4 h-12 border-b border-[#3c3c3c]">
          <Link href="/" className="text-[#569cd6] font-mono text-sm font-bold" onClick={() => setOpen(false)}>
            &gt;_ jawad.achraf
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button
              className="text-[#858585] hover:text-white p-2"
              onClick={() => setOpen(false)}
              aria-label={t("closeMenu")}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex flex-col flex-1 px-6 py-8 gap-2">
          {navItems.map((l, i) => (
            <Link
              key={l.key}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
              className={`font-mono text-lg py-4 border-b border-[#3c3c3c] transition-all duration-300 ${
                open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 rtl:translate-x-4"
              } ${active === l.key ? "text-white" : "text-[#858585] hover:text-white"}`}
            >
              {active === l.key && <span className="text-[#569cd6] me-2">→</span>}
              {t(l.key)}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
