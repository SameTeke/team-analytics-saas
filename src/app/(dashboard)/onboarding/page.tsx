"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const steps = [
  { id: "workspace", title: "Create workspace" },
  { id: "invite", title: "Invite team" },
  { id: "finish", title: "Finish onboarding" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [workspaceName, setWorkspaceName] = useState("");
  const [workspaceSize, setWorkspaceSize] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [invites, setInvites] = useState<string[]>([]);

  const step = steps[currentStep];
  const progress = useMemo(
    () => ((currentStep + 1) / steps.length) * 100,
    [currentStep]
  );

  const canContinueWorkspace = workspaceName.trim().length > 1;

  const addInvite = () => {
    const nextEmail = inviteEmail.trim();
    if (!nextEmail) {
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

  return (
    <div className="space-y-8">
      <header className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Onboarding
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          Let’s set up your workspace
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          A short setup flow to personalize your dashboard and invite your team.
        </p>
        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Step {currentStep + 1} of {steps.length}
            </span>
            <span>{step.title}</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="grid gap-2 text-xs text-slate-500 sm:grid-cols-3">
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
                Create workspace
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Give your workspace a clear, internal name. You can update this
                later.
              </p>
            </div>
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
                  value={workspaceName}
                  onChange={(event) => setWorkspaceName(event.target.value)}
                  placeholder="Acme Enterprise"
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label
                  htmlFor="workspaceSize"
                  className="text-xs font-medium text-slate-300"
                >
                  Team size
                </label>
                <select
                  id="workspaceSize"
                  value={workspaceSize}
                  onChange={(event) => setWorkspaceSize(event.target.value)}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
                >
                  <option value="" disabled>
                    Select size
                  </option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="200+">200+</option>
                </select>
              </div>
            </div>
            {!canContinueWorkspace ? (
              <div className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs text-slate-400">
                Enter a workspace name to continue.
              </div>
            ) : null}
          </div>
        ) : null}

        {currentStep === 1 ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Invite team members
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Add colleagues now or skip and invite later. Emails are stored
                locally in this mock flow.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={inviteEmail}
                onChange={(event) => setInviteEmail(event.target.value)}
                placeholder="name@company.com"
                className="flex-1 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={addInvite}
                className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
              >
                Add invite
              </button>
            </div>

            {invites.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/50 p-6 text-sm text-slate-400">
                No invites yet. Add team members to pre-fill your workspace or
                skip for now.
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
                      className="text-xs text-slate-400 transition hover:text-slate-200"
                    >
                      Remove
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
                Finish onboarding
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Review your setup details. You can edit everything later in
                workspace settings.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Workspace
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {workspaceName || "Acme Enterprise"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Team size: {workspaceSize || "Not specified"}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Invites
                </p>
                <p className="mt-2 text-sm font-semibold text-white">
                  {invites.length === 0
                    ? "No invites yet"
                    : `${invites.length} pending`}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  You can add or remove invites anytime.
                </p>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4 text-sm text-slate-400">
              Everything is ready. Head to the dashboard to start exploring your
              reports and team workspace.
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
          Back
        </button>
        <div className="flex flex-wrap gap-3">
          {currentStep === 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-900"
            >
              Skip for now
            </button>
          ) : null}
          {currentStep < steps.length - 1 ? (
            <button
              type="button"
              onClick={goNext}
              disabled={currentStep === 0 && !canContinueWorkspace}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Continue
            </button>
          ) : (
            <button
              type="button"
              onClick={() => router.replace("/")}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
            >
              Go to dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
