"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useToast } from "@/components/ui/ToastProvider";
import { fetchJson } from "@/lib/api/fetchJson";
import type { ProfilePayload } from "@/types/api";

const STORAGE_KEY = "profile";
const TIMEZONES: { value: string; label: string }[] = [
  { value: "Europe/Istanbul", label: "Europe/Istanbul" },
  { value: "America/Los_Angeles", label: "America/Los_Angeles" },
  { value: "America/New_York", label: "America/New_York" },
  { value: "Europe/London", label: "Europe/London" },
  { value: "Asia/Singapore", label: "Asia/Singapore" },
];

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase() || "?";
}

function loadStored(): ProfilePayload | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ProfilePayload;
  } catch {
    return null;
  }
}

export default function ProfileSettingsPage() {
  const t = useTranslations("settingsProfile");
  const { addToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState("");
  const [title, setTitle] = useState("");
  const [timezone, setTimezone] = useState("Europe/Istanbul");
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [saved, setSaved] = useState<ProfilePayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadProfile = useCallback(async () => {
    try {
      const api = await fetchJson<ProfilePayload>("/api/profile", {
        cache: "no-store",
      });
      const stored = loadStored();
      const merged: ProfilePayload = {
        fullName: stored?.fullName ?? api.fullName,
        title: stored?.title ?? api.title,
        timezone: stored?.timezone ?? api.timezone,
        photoDataUrl: stored?.photoDataUrl ?? api.photoDataUrl,
      };
      setFullName(merged.fullName);
      setTitle(merged.title);
      setTimezone(merged.timezone);
      setPhotoDataUrl(merged.photoDataUrl ?? null);
      setSaved(merged);
    } catch {
      const stored = loadStored();
      if (stored) {
        setFullName(stored.fullName);
        setTitle(stored.title);
        setTimezone(stored.timezone);
        setPhotoDataUrl(stored.photoDataUrl ?? null);
        setSaved(stored);
      } else {
        setFullName("Maya Lin");
        setTitle("Operations Lead");
        setTimezone("Europe/Istanbul");
        setSaved({
          fullName: "Maya Lin",
          title: "Operations Lead",
          timezone: "Europe/Istanbul",
        });
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file?.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoDataUrl(reader.result as string);
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSave = () => {
    const payload: ProfilePayload = {
      fullName: fullName.trim() || saved?.fullName || "Maya Lin",
      title: title.trim() || saved?.title || "Operations Lead",
      timezone,
      photoDataUrl: photoDataUrl ?? undefined,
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
    if (saved) {
      setFullName(saved.fullName);
      setTitle(saved.title);
      setTimezone(saved.timezone);
      setPhotoDataUrl(saved.photoDataUrl ?? null);
      addToast({ title: t("resetSuccess"), variant: "info" });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 animate-pulse rounded bg-slate-800" />
        <div className="h-64 animate-pulse rounded-2xl bg-slate-800/50" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">{t("title")}</h2>
        <p className="mt-1 text-sm text-slate-300">{t("subtitle")}</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr,2fr]">
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
              {t("photoLabel")}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-800 text-sm font-semibold text-slate-200">
                {photoDataUrl ? (
                  <Image unoptimized width={64} height={64}
                    src={photoDataUrl}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  getInitials(fullName)
                )}
              </div>
              <div className="space-y-2 text-xs text-slate-300">
                <p>{t("photoHint")}</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  className="hidden"
                  onChange={handlePhotoChange}
                  aria-label={t("photoAction")}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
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
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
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
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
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
                  className="w-full rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 text-sm text-slate-300"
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
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-500 focus:outline-none"
                  aria-label={t("timezoneLabel")}
                >
                  {TIMEZONES.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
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
        </div>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h3 className="text-lg font-semibold text-white">
          {t("notificationsTitle")}
        </h3>
        <p className="mt-1 text-sm text-slate-300">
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
