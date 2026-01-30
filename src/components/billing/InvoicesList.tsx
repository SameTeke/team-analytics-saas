"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Skeleton from "@/components/ui/Skeleton";
import { fetchJson } from "@/lib/api/fetchJson";
import type { Invoice, InvoiceStatus, InvoicesResponse } from "@/types/api";

const STATUS_KEYS: Record<InvoiceStatus, string> = {
  paid: "statusPaid",
  pending: "statusPending",
  overdue: "statusOverdue",
};

export default function InvoicesList() {
  const t = useTranslations("billing");
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<InvoiceStatus | "all">("all");

  useEffect(() => {
    const ac = new AbortController();
    const load = async () => {
      try {
        const res = await fetchJson<InvoicesResponse>("/api/invoices", {
          signal: ac.signal,
          cache: "no-store",
        });
        setInvoices(res.data.invoices);
      } catch {
        setInvoices([]);
      } finally {
        setIsLoading(false);
      }
    };
    load();
    return () => ac.abort();
  }, []);

  const filtered =
    filter === "all" ? invoices : invoices.filter((inv) => inv.status === filter);

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
      <h3 className="text-lg font-semibold text-white">
        {t("invoices.title")}
      </h3>
      <p className="mt-1 text-sm text-slate-300">{t("invoices.subtitle")}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
            filter === "all"
              ? "bg-slate-700 text-slate-100"
              : "border border-slate-700 text-slate-400 hover:bg-slate-800"
          }`}
        >
          {t("invoices.filterAll")}
        </button>
        <button
          type="button"
          onClick={() => setFilter("paid")}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
            filter === "paid"
              ? "bg-slate-700 text-slate-100"
              : "border border-slate-700 text-slate-400 hover:bg-slate-800"
          }`}
        >
          {t("invoices.statusPaid")}
        </button>
        <button
          type="button"
          onClick={() => setFilter("pending")}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
            filter === "pending"
              ? "bg-slate-700 text-slate-100"
              : "border border-slate-700 text-slate-400 hover:bg-slate-800"
          }`}
        >
          {t("invoices.statusPending")}
        </button>
      </div>
      {isLoading ? (
        <div className="mt-6 space-y-3">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-12 w-full rounded-xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-sm text-slate-300">
          {t("invoices.empty")}
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {filtered.map((inv) => (
            <li
              key={inv.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-100">
                  {inv.invoiceNo}
                </p>
                <p className="text-xs text-slate-400">
                  {t("invoices.date")}: {inv.date} · {t("invoices.status")}:{" "}
                  {t(`invoices.${STATUS_KEYS[inv.status]}`)}
                </p>
              </div>
              <p className="text-sm font-medium text-slate-200">{inv.amount}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
