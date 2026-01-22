export default function BillingSettingsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">Billing</h2>
        <p className="mt-1 text-sm text-slate-400">
          Review your plan, payment method, and invoice history. UI only.
        </p>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {[
            {
              name: "Free",
              price: "$0",
              description: "Core dashboards for small teams.",
              isActive: true,
            },
            {
              name: "Pro",
              price: "$39",
              description: "Advanced analytics and team controls.",
              isActive: false,
            },
            {
              name: "Enterprise",
              price: "Custom",
              description: "Security, SSO, and dedicated support.",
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
                  {plan.name === "Pro" ? "/seat" : ""}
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
                {plan.isActive ? "Current plan" : "Select plan"}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white">Payment method</h3>
        <p className="mt-1 text-sm text-slate-400">
          Update your billing contact and payment details.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-4">
          <div>
            <p className="text-sm font-semibold text-slate-100">
              Visa ending in 4242
            </p>
            <p className="text-xs text-slate-500">
              Expires 08/2027 · billing@acme.io
            </p>
          </div>
          <button
            type="button"
            className="rounded-lg border border-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900"
          >
            Update card
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white">Invoices</h3>
        <p className="mt-1 text-sm text-slate-400">
          No invoices yet. Future invoices will appear here.
        </p>
        <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-sm text-slate-400">
          Invoices will be available after your first billing cycle.
        </div>
      </section>
    </div>
  );
}
