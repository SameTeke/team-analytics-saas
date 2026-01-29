"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

const navigation = [
  { key: "overview", href: "/overview" },
  { key: "team", href: "/team" },
  { key: "accounts", href: "/accounts" },
  { key: "billing", href: "/billing" },
  { key: "reports", href: "/reports" },
  { key: "settings", href: "/settings" },
];

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const tSidebar = useTranslations("sidebar");

  return (
    <>
      <aside className="hidden w-64 flex-col border-r border-slate-800 bg-slate-950 px-4 py-6 lg:flex">
        <SidebarContent />
      </aside>
      <div
        className={`fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm transition lg:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        role="presentation"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-slate-950 px-4 py-6 transition-transform lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-2">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            {tSidebar("navigationLabel")}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-800 px-2 py-1 text-xs text-slate-300 transition hover:bg-slate-900"
          >
            {tSidebar("close")}
          </button>
        </div>
        <div className="mt-4 flex flex-1 flex-col">
          <SidebarContent />
        </div>
      </aside>
    </>
  );
}

function SidebarContent() {
  const locale = useLocale();
  const tNav = useTranslations("nav");
  const tSidebar = useTranslations("sidebar");
  const localizedHref = (href: string) =>
    `/${locale}${href === "/" ? "" : href}`;

  return (
    <>
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-sm font-semibold text-white">
          AC
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            {tSidebar("workspaceLabel")}
          </p>
          <p className="text-sm font-semibold text-slate-100">
            Acme Enterprise
          </p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {navigation.map((item) => (
          <Link
            key={item.key}
            href={localizedHref(item.href)}
            className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-900 hover:text-slate-100"
          >
            {tNav(item.key)}
          </Link>
        ))}
      </nav>

      <div className="mt-auto rounded-xl border border-slate-800 bg-slate-900/40 p-4 text-sm text-slate-300">
        <p className="font-semibold text-slate-100">
          {tSidebar("planLabel", { plan: tSidebar("planEnterprise") })}
        </p>
        <p className="mt-1 text-xs text-slate-500">
          {tSidebar("seatsRemaining", { count: 12 })}
        </p>
      </div>
    </>
  );
}
