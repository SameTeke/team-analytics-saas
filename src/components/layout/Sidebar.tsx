 "use client";

import Link from "next/link";

const navigation = [
  { label: "Overview", href: "/" },
  { label: "Team", href: "/team" },
  { label: "Accounts", href: "/accounts" },
  { label: "Billing", href: "/billing" },
  { label: "Reports", href: "/reports" },
  { label: "Settings", href: "/settings" },
];

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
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
            Navigation
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-800 px-2 py-1 text-xs text-slate-300 transition hover:bg-slate-900"
          >
            Close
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
  return (
    <>
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-sm font-semibold text-white">
          AC
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Workspace
          </p>
          <p className="text-sm font-semibold text-slate-100">
            Acme Enterprise
          </p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-900 hover:text-slate-100"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto rounded-xl border border-slate-800 bg-slate-900/40 p-4 text-sm text-slate-300">
        <p className="font-semibold text-slate-100">Plan: Enterprise</p>
        <p className="mt-1 text-xs text-slate-500">
          12 seats remaining · Renews Aug 2026
        </p>
      </div>
    </>
  );
}
