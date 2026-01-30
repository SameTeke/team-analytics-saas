"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/ToastProvider";
import { fetchJson } from "@/lib/api/fetchJson";
import type { WorkspacePayload } from "@/types/api";

const STORAGE_KEY = "workspace";
const REGION_KEYS: Record<string, string> = {
  "tr-turkey": "trTurkey",
  "us-west": "usWest",
  "us-east": "usEast",
  "eu-central": "euCentral",
  "ap-southeast": "apSoutheast",
};

const DEFAULT_WORKSPACE: WorkspacePayload = {
  name: "Acme Enterprise",
  region: "tr-turkey",
};

function loadStored(): WorkspacePayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as WorkspacePayload;
  } catch {
    return null;
  }
}

export default function WorkspaceSettingsPage() {
  const t = useTranslations("settingsWorkspace");
  const locale = useLocale();
  const router = useRouter();
  const { addToast } = useToast();

  const [name, setName] = useState(DEFAULT_WORKSPACE.name);
  const [region, setRegion] = useState(DEFAULT_WORKSPACE.region);
  const [saved, setSaved] = useState<WorkspacePayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const loadWorkspace = useCallback(async () => {
    try {
      const api = await fetchJson<WorkspacePayload>("/api/workspace", {
        cache: "no-store",
      });
      const stored = loadStored();
      const merged: WorkspacePayload = {
        name: stored?.name ?? api.name,
        region: stored?.region ?? api.region,
      };
      setName(merged.name);
      setRegion(merged.region);
      setSaved(merged);
    } catch {
      const stored = loadStored();
      if (stored) {
        setName(stored.name);
        setRegion(stored.region);
        setSaved(stored);
      } else {
        setName(DEFAULT_WORKSPACE.name);
        setRegion(DEFAULT_WORKSPACE.region);
        setSaved(DEFAULT_WORKSPACE);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  const handleSave = () => {
    const payload: WorkspacePayload = {
      name: name.trim() || DEFAULT_WORKSPACE.name,
      region,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setSaved(payload);
      addToast({ title: t("saveSuccess"), variant: "success" });
    } catch {
      addToast({
        title: t("saveSuccess"),
        description: "localStorage failed",
        variant: "error",
      });
    }
  };

  const handleReset = () => {
    setName(DEFAULT_WORKSPACE.name);
    setRegion(DEFAULT_WORKSPACE.region);
    setSaved(DEFAULT_WORKSPACE);
    addToast({ title: t("resetSuccess"), variant: "info" });
  };

  const handleDeleteConfirm = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      addToast({
        title: t("deletedRedirect"),
        variant: "info",
      });
      setDeleteModalOpen(false);
      router.push(`/${locale}/onboarding`);
    } catch {
      addToast({
        title: t("deleteAction"),
        description: "localStorage failed",
        variant: "error",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-56 animate-pulse rounded bg-slate-800" />
        <div className="h-48 animate-pulse rounded-2xl bg-slate-800/50" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">{t("title")}</h2>
        <p className="mt-1 text-sm text-slate-300">{t("subtitle")}</p>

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
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
              />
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
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
                aria-label={t("regionLabel")}
              >
                {Object.entries(REGION_KEYS).map(([value, key]) => (
                  <option key={value} value={value}>
                    {t(`regions.${key}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleSave}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
            >
              {t("save")}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900"
            >
              {t("reset")}
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6">
        <h3 className="text-lg font-semibold text-white">{t("deleteTitle")}</h3>
        <p className="mt-1 text-sm text-rose-200">{t("deleteSubtitle")}</p>
        <button
          type="button"
          onClick={() => setDeleteModalOpen(true)}
          className="mt-4 rounded-lg border border-rose-400/60 px-4 py-2 text-sm font-semibold text-rose-100 transition hover:bg-rose-500/20"
        >
          {t("deleteAction")}
        </button>
      </section>

      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-workspace-title"
          aria-describedby="delete-workspace-desc"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <h3
              id="delete-workspace-title"
              className="text-lg font-semibold text-white"
            >
              {t("deleteConfirmTitle")}
            </h3>
            <p
              id="delete-workspace-desc"
              className="mt-2 text-sm text-slate-300"
            >
              {t("deleteConfirmMessage")}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-400"
              >
                {t("deleteConfirmButton")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
