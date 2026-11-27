"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useAuth } from "@/contexts/AuthContext";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";

type TopbarProps = {
  onMenuClick: () => void;
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { user, logout, plan } = useAuth();
  const locale = useLocale();
  const t = useTranslations("Topbar");

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/90 px-6 py-4 backdrop-blur lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            {t("dashboard")}
          </p>
          <h1 className="text-lg font-semibold text-slate-100">
            {t("overview")}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <LanguageSwitcher className="flex items-center gap-2" />
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-800 lg:hidden"
          >
            {t("menu")}
          </button>
          <Link
            href={`/${locale}/reports`}
            className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-100 transition hover:bg-slate-800"
          >
            {t("reports")}
          </Link>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-slate-800 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
          >
            {t("signOut")}
          </button>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              plan === "Pro"
                ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-200"
                : "border-slate-700 bg-slate-900 text-slate-300"
            }`}
          >
            {t("plan", { plan })}
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-slate-200">
            {user?.name
              ? user.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
              : "ML"}
          </div>
        </div>
      </div>
    </header>
  );
}
