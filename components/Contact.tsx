"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type Errors = { name?: string; email?: string; message?: string };
type Status = "idle" | "success" | "error";

export default function Contact() {
  const t = useTranslations("contact");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitting, setSubmitting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setForm({ name: "", email: "", message: "" });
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

        <p dir="ltr" className="mt-4 font-mono text-2xl font-semibold text-white text-center sm:text-3xl">{"};"}</p>
      </div>
    </section>
  );
}
