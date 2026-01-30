"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

type LanguageSwitcherProps = {
  className?: string;
};

const supportedLocales = ["en", "tr"] as const;

export default function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const t = useTranslations("common");

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value;

    if (nextLocale === locale) {
      return;
    }

    const segments = pathname.split("/").filter(Boolean);
    const hasLocale =
      segments.length > 0 &&
      supportedLocales.includes(segments[0] as (typeof supportedLocales)[number]);
    const nextSegments = hasLocale
      ? [nextLocale, ...segments.slice(1)]
      : [nextLocale, ...segments];
    const nextPathname = `/${nextSegments.join("/")}`;
    const search = searchParams.toString();

    router.replace(search ? `${nextPathname}?${search}` : nextPathname);
  };

  return (
    <label className={className}>
      <span className="sr-only">{t("language")}</span>
      <span className="text-xs font-medium text-slate-300">
        {t("language")}
      </span>
      <select
        value={locale}
        onChange={handleChange}
        className="ml-2 rounded-lg border border-slate-800 bg-slate-900 px-2 py-1 text-xs font-medium text-slate-100"
        aria-label={t("language")}
      >
        <option value="en">{t("en")}</option>
        <option value="tr">{t("tr")}</option>
      </select>
    </label>
  );
}
