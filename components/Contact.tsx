"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Mail } from "lucide-react";
import { profile } from "@/data";

type Errors = { name?: string; email?: string; message?: string };
type Status = "idle" | "success" | "error";

export default function Contact() {
  const t = useTranslations("contact");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitting, setSubmitting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const honeyRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); }, []);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = t("errors.nameRequired");
    if (!form.email.trim()) e.email = t("errors.emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t("errors.emailInvalid");
    if (!form.message.trim()) e.message = t("errors.messageRequired");
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Honeypot: real users never fill this hidden field — silently drop bots.
    if (honeyRef.current?.value.trim()) {
      setForm({ name: "", email: "", message: "" });
      setStatus("success");
      return;
    }
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, company: honeyRef.current?.value ?? "" }),
      });
      if (res.ok) {
        setForm({ name: "", email: "", message: "" });
        if (honeyRef.current) honeyRef.current.value = "";
        setErrors({});
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const field = (key: keyof typeof form) => ({
    value: form[key],
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm({ ...form, [key]: e.target.value });
      if (errors[key]) setErrors({ ...errors, [key]: undefined });
    },
  });

  return (
    <section id="contact" className="flex min-h-full items-center justify-center bg-[#1e1e1e] px-4 py-10 sm:px-8 md:px-12">
      {status !== "idle" && (
        <div
          role="status"
          aria-live="polite"
          onClick={() => setStatus("idle")}
          className={`fixed bottom-6 end-6 z-50 flex cursor-pointer items-start gap-3 rounded-xl border bg-[#252526] px-5 py-4 font-mono text-sm shadow-2xl shadow-black/50 ${
            status === "success" ? "border-[#6a9955]/40" : "border-[#f44747]/40"
          }`}
        >
          <span className={`mt-0.5 ${status === "success" ? "text-[#6a9955]" : "text-[#f44747]"}`}>
            {status === "success" ? "✓" : "!"}
          </span>
          <div>
            <p className={status === "success" ? "text-[#6a9955]" : "text-[#f44747]"}>
              {status === "success" ? t("success") : t("errors.sendFailed")}
            </p>
            {status === "success" && <p className="mt-1 text-[#858585]">{t("successDesc")}</p>}
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setStatus("idle"); }}
            aria-label={t("dismiss")}
            className="ms-4 cursor-pointer text-[#858585] hover:text-white transition"
          >
            ✕
          </button>
        </div>
      )}

      <div className="w-full max-w-3xl rounded-[28px] border border-[#3c3c3c] bg-gradient-to-br from-[#252526] via-[#222325] to-[#1f1f1f] p-6 shadow-2xl shadow-black/30 sm:p-8 lg:p-10">
        <div className="mb-8 text-center">
          <p className="mb-2 font-mono text-sm text-[#6a9955]">{t("letsConnect")}</p>
          <h2 dir="ltr" className="font-mono text-2xl font-semibold text-white sm:text-3xl">
            <span className="text-[#dcdcaa]">sendMessage</span>
            <span className="text-white">(){"{"}</span>
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Honeypot: hidden from users & assistive tech; only bots fill it. */}
          <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
            <label htmlFor="company">{t("honeypot")}</label>
            <input
              ref={honeyRef}
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {(["name", "email"] as const).map((key) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="font-mono text-xs text-[#569cd6]">
                  {t(key)}:<span className="text-[#f44747]" aria-hidden="true"> *</span>
                </label>
                <input
                  type={key === "email" ? "email" : "text"}
                  placeholder={key === "name" ? t("namePlaceholder") : t("emailPlaceholder")}
                  {...field(key)}
                  className={`w-full border-b bg-transparent px-1 py-2 font-mono text-sm text-[#e5e7eb] outline-none transition duration-200 placeholder:text-[#5b6770] ${errors[key] ? "border-[#f44747]" : "border-[#3c3c3c] focus:border-[#569cd6]"}`}
                />
                {errors[key] && <span id={`${key}-error`} className="font-mono text-xs text-[#f44747]">{errors[key]}</span>}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-mono text-xs text-[#569cd6]">
              {t("message")}:<span className="text-[#f44747]" aria-hidden="true"> *</span>
            </label>
            <textarea
              rows={10}
              placeholder={t("messagePlaceholder")}
              {...field("message")}
              className={`w-full border-b bg-transparent px-1 py-2 font-mono text-sm text-[#e5e7eb] outline-none transition duration-200 placeholder:text-[#5b6770] resize-none ${errors.message ? "border-[#f44747]" : "border-[#3c3c3c] focus:border-[#569cd6]"}`}
            />
            {errors.message && <span id="message-error" className="font-mono text-xs text-[#f44747]">{errors.message}</span>}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-xs text-[#6a9955]">{t("replyNote")}</p>
            <button
              type="submit"
              dir="ltr"
              disabled={submitting}
              className="cursor-pointer font-mono text-sm text-[#569cd6] border border-[#3c3c3c] px-6 py-2 hover:border-[#569cd6] hover:text-white transition duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? t("sending") : t("submit")}
            </button>
          </div>
        </form>

        <div className="mt-8 border-t border-[#3c3c3c] pt-6">
          <p className="mb-4 font-mono text-xs text-[#6a9955]">{t("directContact")}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              dir="ltr"
              className="flex items-center gap-2 rounded border border-[#3c3c3c] px-3 py-2 font-mono text-xs text-[#cccccc] transition-colors hover:border-[#569cd6] hover:text-white"
            >
              <Mail size={14} className="text-[#569cd6]" />
              {t("emailLabel")}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="flex items-center gap-2 rounded border border-[#3c3c3c] px-3 py-2 font-mono text-xs text-[#cccccc] transition-colors hover:border-[#569cd6] hover:text-white"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" className="text-[#569cd6]" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.27V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
              {t("linkedinLabel")}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="flex items-center gap-2 rounded border border-[#3c3c3c] px-3 py-2 font-mono text-xs text-[#cccccc] transition-colors hover:border-[#569cd6] hover:text-white"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" className="text-[#569cd6]" aria-hidden="true">
                <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.39 1.24-3.23-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.41 1.02.01 2.04.14 3 .41 2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.7.83.58C20.56 22.29 24 17.79 24 12.5 24 5.87 18.63.5 12 .5z" />
              </svg>
              {t("githubLabel")}
            </a>
          </div>
        </div>

        <p dir="ltr" className="mt-4 font-mono text-2xl font-semibold text-white text-center sm:text-3xl">{"};"}</p>
      </div>
    </section>
  );
}
