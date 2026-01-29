import { getTranslations } from "next-intl/server";

export default async function ProfileSettingsPage() {
  const t = await getTranslations("settingsProfile");

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">{t("title")}</h2>
        <p className="mt-1 text-sm text-slate-400">
          {t("subtitle")}
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr,2fr]">
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              {t("photoLabel")}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 text-sm font-semibold text-slate-200">
                ML
              </div>
              <div className="space-y-2 text-xs text-slate-500">
                <p>{t("photoHint")}</p>
                <button
                  type="button"
                  className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-200 transition hover:bg-slate-900"
                >
                  {t("photoAction")}
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="fullName"
                  className="text-xs font-medium text-slate-300"
                >
                  {t("fullNameLabel")}
                </label>
                <input
                  id="fullName"
                  defaultValue="Maya Lin"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="title"
                  className="text-xs font-medium text-slate-300"
                >
                  {t("titleLabel")}
                </label>
                <input
                  id="title"
                  defaultValue="Operations Lead"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="email"
                  className="text-xs font-medium text-slate-300"
                >
                  {t("emailLabel")}
                </label>
                <input
                  id="email"
                  defaultValue="maya@acme.io"
                  disabled
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-400"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="timezone"
                  className="text-xs font-medium text-slate-300"
                >
                  {t("timezoneLabel")}
                </label>
                <select
                  id="timezone"
                  defaultValue="america-los-angeles"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="america-los-angeles">
                    America/Los_Angeles
                  </option>
                  <option value="america-new-york">America/New_York</option>
                  <option value="europe-london">Europe/London</option>
                  <option value="asia-singapore">Asia/Singapore</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                {t("save")}
              </button>
              <button
                type="button"
                className="rounded-lg border border-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900"
              >
                {t("reset")}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white">
          {t("notificationsTitle")}
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          {t("notificationsSubtitle")}
        </p>
        <div className="mt-6 space-y-4">
          {[
            t("notifications.weekly"),
            t("notifications.critical"),
            t("notifications.invites"),
          ].map((item) => (
            <label
              key={item}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-3 text-sm text-slate-200"
            >
              <span>{item}</span>
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-400"
              />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
}
