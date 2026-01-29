"use client";

import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold text-white">{t("title")}</h1>
      <p className="mt-3 text-sm text-slate-400">{t("subtitle")}</p>
    </main>
  );
}
