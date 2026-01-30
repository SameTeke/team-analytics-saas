"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import FeatureGate from "@/components/ui/FeatureGate";
import Skeleton from "@/components/ui/Skeleton";
import { useAuth } from "@/contexts/AuthContext";
import { fetchJson } from "@/lib/api/fetchJson";
import type { OverviewResponse } from "@/types/api";

export default function DashboardPage() {
  const t = useTranslations("overview");
  const { isPro } = useAuth();
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [dateRange, setDateRange] = useState("last-6-weeks");

  useEffect(() => {
    const controller = new AbortController();

    const loadOverview = async () => {
      try {
        const payload = await fetchJson<OverviewResponse>("/api/overview", {
          signal: controller.signal,
        });
        setData(payload);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setData(null);
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadOverview();

    return () => controller.abort();
  }, []);

  const activitySeries = useMemo(() => {
    if (!data?.data.weeklyActivity) {
      return [];
    }
    return data.data.weeklyActivity.map((item) => ({
      ...item,
      week: t(`weeks.${item.week}`),
    }));
  }, [data, t]);

  const kpis = useMemo(() => {
    if (!data?.data.kpis) {
      return [];
    }
    return data.data.kpis.map((item) => ({
      ...item,
      label: t(`kpis.${item.id}`),
    }));
  }, [data, t]);

  const activityItems = useMemo(() => {
    if (!data?.data.activity) {
      return [];
    }
    return data.data.activity.map((item) => ({
      ...item,
      title: t(`activity.${item.id}`),
      timestamp: t(`activityTimestamps.${item.id}`),
    }));
  }, [data, t]);

  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900/70 via-slate-900/40 to-slate-900/20 p-8">
        <p className="text-sm text-slate-300">{t("welcomeBack")}</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">
          {t("title")}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          {t("subtitle")}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <label htmlFor="overview-date-range" className="text-xs uppercase tracking-[0.2em] text-slate-400">
            {t("dateRange")}
          </label>
          <select
            id="overview-date-range"
            value={dateRange}
            onChange={(event) => setDateRange(event.target.value)}
            className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 focus:border-indigo-500 focus:outline-none"
            aria-label={t("dateRange")}
          >
            <option value="last-7-days">{t("ranges.last-7-days")}</option>
            <option value="last-30-days">{t("ranges.last-30-days")}</option>
            <option value="last-6-weeks">{t("ranges.last-6-weeks")}</option>
            <option value="quarter-to-date">{t("ranges.quarter-to-date")}</option>
          </select>
          <span className="text-xs text-slate-400">
            {t("uiOnly")}
          </span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {isLoading
          ? Array.from({ length: 3 }).map((_, index) => (
              <div
                key={`kpi-skeleton-${index}`}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
              >
                <Skeleton className="h-3 w-32" />
                <Skeleton className="mt-4 h-8 w-24" />
                <Skeleton className="mt-3 h-4 w-16" />
              </div>
            ))
          : kpis.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {item.label}
                </p>
                <p className="mt-3 text-2xl font-semibold text-white">
                  {item.value}
                </p>
                <p
                  className={`mt-2 text-sm ${
                    item.trend === "down"
                      ? "text-rose-400"
                      : item.trend === "flat"
                      ? "text-slate-400"
                      : "text-emerald-400"
                  }`}
                >
                  {item.change}
                </p>
              </div>
            ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <FeatureGate
            isLocked={!isPro}
            title={t("featureGates.analytics.title")}
            description={t("featureGates.analytics.description")}
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {t("weeklyActiveUsers")}
                </h3>
                <span className="text-xs text-slate-400">
                  {t(`ranges.${dateRange}`)}
                </span>
              </div>
              <div className="mt-6 h-64">
                {isLoading ? (
                  <Skeleton className="h-full w-full rounded-2xl" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={activitySeries}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                      <XAxis dataKey="week" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip
                        contentStyle={{
                          background: "#0f172a",
                          border: "1px solid #1f2937",
                          color: "#e2e8f0",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="activeUsers"
                        stroke="#6366f1"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </FeatureGate>

          <FeatureGate
            isLocked={!isPro}
            title={t("featureGates.productivity.title")}
            description={t("featureGates.productivity.description")}
          >
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">
                  {t("tasksCompleted")}
                </h3>
                <span className="text-xs text-slate-400">
                  {t(`ranges.${dateRange}`)}
                </span>
              </div>
              <div className="mt-6 h-64">
                {isLoading ? (
                  <Skeleton className="h-full w-full rounded-2xl" />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activitySeries}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                      <XAxis dataKey="week" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip
                        contentStyle={{
                          background: "#0f172a",
                          border: "1px solid #1f2937",
                          color: "#e2e8f0",
                        }}
                      />
                      <Bar dataKey="tasksCompleted" fill="#22d3ee" radius={8} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </FeatureGate>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-lg font-semibold text-white">
            {t("recentActivity")}
          </h3>
          {isLoading ? (
            <div className="mt-4 space-y-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`activity-skeleton-${index}`}
                  className="rounded-lg border border-slate-800 bg-slate-950/40 px-4 py-3"
                >
                  <Skeleton className="h-3 w-40" />
                  <Skeleton className="mt-2 h-3 w-20" />
                </div>
              ))}
            </div>
          ) : (
            <>
              {activityItems.length ? (
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {activityItems.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-lg border border-slate-800 bg-slate-950/40 px-4 py-3"
                    >
                      <p className="text-sm text-slate-100">{item.title}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.timestamp}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-sm text-slate-300">
                  {t("emptyActivity")}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
