"use client";

import { useTranslations } from "next-intl";
import { useAuth } from "@/contexts/AuthContext";
import InvoicesList from "@/components/billing/InvoicesList";

export default function BillingSettingsPage() {
  const t = useTranslations("billing");

  const { isPro } = useAuth();
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">{t("title")}</h2>
        <p className="mt-1 text-sm text-slate-300">
          {t("subtitle")}
        </p>
        <div className="mt-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-sm text-indigo-200">
          {t("proHint")}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {[
            {
              name: t("plans.free.name"),
              price: "$0",
              description: t("plans.free.description"),
              isActive: !isPro,
            },
            {
              name: t("plans.pro.name"),
              price: "$39",
              description: t("plans.pro.description"),
              isActive: isPro,
            },
            {
              name: t("plans.enterprise.name"),
              price: t("plans.enterprise.price"),
              description: t("plans.enterprise.description"),
              isActive: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-5 ${
                plan.isActive
                  ? "border-indigo-500/50 bg-indigo-500/10"
                  : "border-slate-800 bg-slate-950/40"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                {plan.name}
              </p>
              <p className="mt-3 text-2xl font-semibold text-white">
                {plan.price}
                <span className="text-sm font-normal text-slate-300">
                  {plan.name === t("plans.pro.name") ? t("plans.seatSuffix") : ""}
                </span>
              </p>
              <p className="mt-2 text-sm text-slate-300">{plan.description}</p>
              {plan.isActive && <p className="mt-4 text-sm font-semibold text-indigo-300">{t("plans.current")}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white">
          {t("payment.title")}
        </h3>
        <p className="mt-1 text-sm text-slate-300">
          {t("payment.subtitle")}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-4">
          <div>
            <p className="text-sm font-semibold text-slate-100">
              {t("payment.card")}
            </p>
            <p className="text-xs text-slate-400">
              {t("payment.details")}
            </p>
          </div>
        </div>
      </section>

      <InvoicesList />
    </div>
  );
}
