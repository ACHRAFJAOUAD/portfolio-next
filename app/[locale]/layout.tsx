import type { Metadata } from "next";
import { JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { profile } from "@/data";
import { alternatesFor } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const OG_LOCALE: Record<string, string> = {
  en: "en_US",
  fr: "fr_FR",
  ar: "ar_MA",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s | ${profile.name}` },
    description,
    alternates: alternatesFor(locale),
    openGraph: {
      type: "website",
      siteName: profile.name,
      title,
      description,
      url: `/${locale}`,
      locale: OG_LOCALE[locale] ?? "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";
  const hero = await getTranslations({ locale, namespace: "hero" });

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    jobTitle: hero("role"),
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: hero("location"),
      addressCountry: "MA",
    },
    sameAs: [profile.github, profile.linkedin],
  };

  return (
    <html lang={locale} dir={dir} className={`${mono.variable} ${arabic.variable}`} data-scroll-behavior="smooth">
      <body className="bg-[#1e1e1e] text-white antialiased flex flex-col h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main className="flex-1 overflow-y-auto scroll-smooth scroll-pt-12">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
