"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const settingsNav = [
  { label: "Profile", href: "/settings" },
  { label: "Workspace", href: "/settings/workspace" },
  { label: "Billing", href: "/settings/billing" },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <section className="space-y-8">
      <header className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Settings
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          Manage your account
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Update profile details, configure workspace defaults, and review
          billing information.
        </p>
        <nav className="mt-6 flex flex-wrap gap-2">
          {settingsNav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  isActive
                    ? "border-indigo-500/40 bg-indigo-500/10 text-indigo-200"
                    : "border-slate-800 text-slate-300 hover:bg-slate-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {children}
    </section>
  );
}
