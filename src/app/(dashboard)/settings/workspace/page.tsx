export default function WorkspaceSettingsPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">Workspace settings</h2>
        <p className="mt-1 text-sm text-slate-400">
          Configure defaults that apply to everyone in your workspace.
        </p>

        <div className="mt-6 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label
                htmlFor="workspaceName"
                className="text-xs font-medium text-slate-300"
              >
                Workspace name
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
                Workspace slug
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
                Default role for new members
              </label>
              <select
                id="defaultRole"
                defaultValue="Member"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              >
                <option>Admin</option>
                <option>Member</option>
                <option>Viewer</option>
              </select>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="region"
                className="text-xs font-medium text-slate-300"
              >
                Data region
              </label>
              <select
                id="region"
                defaultValue="us-west"
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              >
                <option value="us-west">US West</option>
                <option value="us-east">US East</option>
                <option value="eu-central">EU Central</option>
                <option value="ap-southeast">AP Southeast</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-4 text-sm text-slate-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-100">Require SSO</p>
                <p className="text-xs text-slate-500">
                  Enforce SSO for all members in this workspace.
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
              Save workspace
            </button>
            <button
              type="button"
              className="rounded-lg border border-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900"
            >
              Reset
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6">
        <h3 className="text-lg font-semibold text-white">Delete workspace</h3>
        <p className="mt-1 text-sm text-rose-200">
          Permanently delete the workspace and all associated data. This is a
          mock action and cannot be undone.
        </p>
        <button
          type="button"
          className="mt-4 rounded-lg border border-rose-400/60 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/20"
        >
          Delete workspace
        </button>
      </section>
    </div>
  );
}
