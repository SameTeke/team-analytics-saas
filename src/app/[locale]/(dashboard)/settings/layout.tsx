"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

const settingsNav = [
  { key: "profile", href: "/settings" },
  { key: "workspace", href: "/settings/workspace" },
  { key: "billing", href: "/settings/billing" },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("settings");
  const localizedHref = (href: string) =>
    `/${locale}${href === "/" ? "" : href}`;

  return (
    <section className="space-y-8">
      <header className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          {t("eyebrow")}
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          {t("subtitle")}
        </p>
        <nav className="mt-6 flex flex-wrap gap-2">
          {settingsNav.map((item) => {
            const href = localizedHref(item.href);
            const isActive = pathname === href;
            return (
              <Link
                key={item.key}
                href={href}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  isActive
                    ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-200"
                    : "border-slate-800 text-slate-300 hover:bg-slate-900"
                }`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>
      </header>

      {children}
    </section>
  );
}
