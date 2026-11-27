"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { saveWorkspace } from "@/lib/demoWorkspace";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";

export default function OnboardingPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("onboarding");
  const [currentStep, setCurrentStep] = useState(0);
  const [workspaceName, setWorkspaceName] = useState("");
  const [workspaceSize, setWorkspaceSize] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [invites, setInvites] = useState<string[]>([]);

  const { user } = useAuth();
  const [saveError, setSaveError] = useState(false);
  const steps = [
    { id: "workspace", title: t("steps.workspace") },
    { id: "invite", title: t("steps.invite") },
    { id: "finish", title: t("steps.finish") },
  ];
  const step = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  const canContinueWorkspace = workspaceName.trim().length > 1;

  const addInvite = () => {
    const nextEmail = inviteEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      return;
    }
    if (!invites.includes(nextEmail)) {
      setInvites((prev) => [...prev, nextEmail]);
    }
    setInviteEmail("");
  };

  const removeInvite = (email: string) => {
    setInvites((prev) => prev.filter((item) => item !== email));
  };

  const goNext = () => setCurrentStep((prev) => Math.min(prev + 1, 2));
  const goBack = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const finish = () => {
    if (!user) return;
    const members = invites.filter(email => email !== user.email.toLowerCase()).map(email => ({
      id: crypto.randomUUID(), name: email.split("@")[0], email, role: "Member" as const, status: "invited" as const,
    }));
    try {
      saveWorkspace(user.email, { name: workspaceName.trim(), teamSize: workspaceSize, members: [
        { id: "workspace-owner", name: user.name, email: user.email, role: "Owner", status: "active" }, ...members,
      ] });
      router.replace(`/${locale}/overview`);
    } catch {
      setSaveError(true);
    }
  };

  return (
    <div className="space-y-8">
      {saveError && <p role="alert">{t("saveError")}</p>}
      <header className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          {t("eyebrow")}
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          {t("subtitle")}
        </p>
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>{t("stepProgress", { current: currentStep + 1, total: steps.length })}</span>
            <span>{step.title}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="grid gap-2 text-xs text-slate-300 sm:grid-cols-3">
            {steps.map((item, index) => (
              <div
                key={item.id}
                className={`rounded-lg border px-3 py-2 ${
                  index === currentStep
                    ? "border-indigo-500/60 bg-indigo-500/10 text-indigo-200"
                    : "border-slate-800 bg-slate-950/40"
                }`}
              >
                {item.title}
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        {currentStep === 0 ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {t("workspace.title")}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {t("workspace.subtitle")}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor="workspaceName"
                  className="text-xs font-medium text-slate-300"
                >
                  {t("workspace.nameLabel")}
                </label>
                <input
                  id="workspaceName"
                  value={workspaceName}
                  onChange={(event) => setWorkspaceName(event.target.value)}
                  placeholder={t("workspace.placeholderName")}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="workspaceSize"
                  className="text-xs font-medium text-slate-300"
                >
                  {t("workspace.teamSizeLabel")}
                </label>
                <select
                  id="workspaceSize"
                  value={workspaceSize}
                  onChange={(event) => setWorkspaceSize(event.target.value)}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="" disabled>
                    {t("workspace.teamSizePlaceholder")}
                  </option>
                  <option value="1-10">{t("workspace.teamSizes.1-10")}</option>
                  <option value="11-50">{t("workspace.teamSizes.11-50")}</option>
                  <option value="51-200">{t("workspace.teamSizes.51-200")}</option>
                  <option value="200+">{t("workspace.teamSizes.200+")}</option>
                </select>
              </div>
            </div>
            {!canContinueWorkspace ? (
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs text-slate-300">
                {t("workspace.validation")}
              </div>
            ) : null}
          </div>
        ) : null}

        {currentStep === 1 ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {t("invite.title")}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {t("invite.subtitle")}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={inviteEmail}
                onChange={(event) => setInviteEmail(event.target.value)}
                placeholder={t("invite.placeholderEmail")}
                className="flex-1 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="button"
                disabled={!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.trim())}
                onClick={addInvite}
                className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                {t("invite.addButton")}
              </button>
            </div>

            {invites.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/50 p-6 text-sm text-slate-300">
                {t("invite.empty")}
              </div>
            ) : (
              <div className="space-y-3">
                {invites.map((email) => (
                  <div
                    key={email}
                    className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/40 px-4 py-2 text-sm text-slate-200"
                  >
                    <span>{email}</span>
                    <button
                      type="button"
                      onClick={() => removeInvite(email)}
                      className="text-xs text-slate-300 transition hover:text-slate-200"
                    >
                      {t("invite.remove")}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {currentStep === 2 ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-white">
                {t("finish.title")}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {t("finish.subtitle")}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {t("finish.workspaceLabel")}
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {workspaceName || t("finish.workspaceNameFallback")}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {t("finish.teamSize", {
                    teamSize: workspaceSize || t("finish.teamSizeNotSpecified"),
                  })}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {t("finish.invitesLabel")}
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {invites.length === 0
                    ? t("finish.noInvites")
                    : t("finish.pendingInvites", { count: invites.length })}
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  {t("finish.invitesHint")}
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4 text-sm text-slate-300">
              {t("finish.footer")}
            </div>
          </div>
        ) : null}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={goBack}
          disabled={currentStep === 0}
          className="rounded-lg border border-slate-800 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {t("actions.back")}
        </button>
        <div className="flex flex-wrap gap-3">
          {currentStep === 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-900"
            >
              {t("actions.skip")}
            </button>
          ) : null}
          {currentStep < steps.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              disabled={currentStep === 0 && !canContinueWorkspace}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t("actions.continue")}
            </button>
          ) : (
            <button
              type="button"
              onClick={finish}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
            >
              {t("actions.goToDashboard")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
