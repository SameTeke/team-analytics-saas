"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("home");
  const locale = useLocale();
  const { login, isAuthenticated, isInitializing } = useAuth();
  const router = useRouter();

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-16">
      <h1 className="text-3xl font-semibold text-white">{t("title")}</h1>
      <p className="mt-3 text-sm text-slate-300">{t("subtitle")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href={`/${locale}/login`}
          className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
        >
          {t("signIn")}
        </Link>
        <button
          type="button"
          disabled={isInitializing}
          onClick={() => {
            if (!isAuthenticated) login();
            router.push(`/${locale}/overview`);
          }}
          className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
        >
          {isAuthenticated ? t("goToOverview") : t("openDemo")}
        </button>
      </div>
    </main>
  );
}
