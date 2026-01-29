import { getTranslations } from "next-intl/server";

export default async function BillingSettingsPage() {
  const t = await getTranslations("billing");

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">{t("title")}</h2>
        <p className="mt-1 text-sm text-slate-400">
          {t("subtitle")}
        </p>
        <div className="mt-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-3 text-sm text-indigo-200">
          {t.rich("proHint", {
            email: (chunks) => <span className="font-semibold">{chunks}</span>,
            password: (chunks) => <span className="font-semibold">{chunks}</span>,
          })}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {[
            {
              name: t("plans.free.name"),
              price: "$0",
              description: t("plans.free.description"),
              isActive: true,
            },
            {
              name: t("plans.pro.name"),
              price: "$39",
              description: t("plans.pro.description"),
              isActive: false,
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
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                {plan.name}
              </p>
              <p className="mt-3 text-2xl font-semibold text-white">
                {plan.price}
                <span className="text-sm font-normal text-slate-400">
                  {plan.name === t("plans.pro.name") ? t("plans.seatSuffix") : ""}
                </span>
              </p>
              <p className="mt-2 text-sm text-slate-400">{plan.description}</p>
              <button
                type="button"
                className={`mt-4 w-full rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  plan.isActive
                    ? "bg-indigo-500 text-white"
                    : "border border-slate-700 text-slate-200 hover:bg-slate-900"
                }`}
              >
                {plan.isActive ? t("plans.current") : t("plans.select")}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white">
          {t("payment.title")}
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          {t("payment.subtitle")}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-4">
          <div>
            <p className="text-sm font-semibold text-slate-100">
              {t("payment.card")}
            </p>
            <p className="text-xs text-slate-500">
              {t("payment.details")}
            </p>
          </div>
          <button
            type="button"
            className="rounded-lg border border-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900"
          >
            {t("payment.update")}
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white">
          {t("invoices.title")}
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          {t("invoices.subtitle")}
        </p>
        <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-sm text-slate-400">
          {t("invoices.empty")}
        </div>
      </section>
    </div>
  );
}
