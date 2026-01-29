import { getTranslations } from "next-intl/server";

export default async function WorkspaceSettingsPage() {
  const t = await getTranslations("settingsWorkspace");

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">{t("title")}</h2>
        <p className="mt-1 text-sm text-slate-400">
          {t("subtitle")}
        </p>

        <div className="mt-6 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="workspaceName"
                className="text-xs font-medium text-slate-300"
              >
                  {t("nameLabel")}
              </label>
              <input
                id="workspaceName"
                defaultValue="Acme Enterprise"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label
                htmlFor="workspaceSlug"
                className="text-xs font-medium text-slate-300"
              >
                  {t("slugLabel")}
              </label>
              <input
                id="workspaceSlug"
                defaultValue="acme-enterprise"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="defaultRole"
                className="text-xs font-medium text-slate-300"
              >
                  {t("defaultRoleLabel")}
              </label>
              <select
                id="defaultRole"
                defaultValue="Member"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              >
                <option value="Admin">{t("roles.admin")}</option>
                <option value="Member">{t("roles.member")}</option>
                <option value="Viewer">{t("roles.viewer")}</option>
              </select>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="region"
                className="text-xs font-medium text-slate-300"
              >
                  {t("regionLabel")}
              </label>
              <select
                id="region"
                defaultValue="us-west"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              >
                <option value="us-west">{t("regions.usWest")}</option>
                <option value="us-east">{t("regions.usEast")}</option>
                <option value="eu-central">{t("regions.euCentral")}</option>
                <option value="ap-southeast">{t("regions.apSoutheast")}</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-4 text-sm text-slate-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-100">{t("ssoTitle")}</p>
                <p className="text-xs text-slate-500">
                  {t("ssoSubtitle")}
                </p>
              </div>
              <input
                type="checkbox"
                defaultChecked={false}
                className="h-4 w-4 rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-400"
              />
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
      </section>

      <section className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6">
        <h3 className="text-lg font-semibold text-white">{t("deleteTitle")}</h3>
        <p className="mt-1 text-sm text-rose-200">
          {t("deleteSubtitle")}
        </p>
        <button
          type="button"
          className="mt-4 rounded-lg border border-rose-400/60 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/20"
        >
          {t("deleteAction")}
        </button>
      </section>
    </div>
  );
}
