"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/components/ui/ToastProvider";
import Skeleton from "@/components/ui/Skeleton";
import { fetchJson } from "@/lib/api/fetchJson";
import type {
  ConnectedAccount,
  AccountStatus,
  AccountsResponse,
} from "@/types/api";

const STATUS_KEYS: Record<AccountStatus, string> = {
  connected: "statusConnected",
  pending: "statusPending",
  disconnected: "statusDisconnected",
};

function formatLastSync(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

export default function AccountsPage() {
  const t = useTranslations("accounts");
  const { addToast } = useToast();
  const [accounts, setAccounts] = useState<ConnectedAccount[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const ac = new AbortController();
    const load = async () => {
      try {
        const res = await fetchJson<AccountsResponse>("/api/accounts", {
          signal: ac.signal,
          cache: "no-store",
        });
        setAccounts(res.data.accounts);
        setError(false);
      } catch (e) {
        if ((e as Error).name !== "AbortError") {
          setAccounts([]);
          setError(true);
        }
      } finally {
        setIsLoading(false);
      }
    };
    load();
    return () => ac.abort();
  }, []);

  const handleConnect = (id: string) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "pending" as AccountStatus } : a
      )
    );
    addToast({ title: t("connect"), variant: "info" });
  };

  const handleDisconnect = (id: string) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: "disconnected" as AccountStatus } : a
      )
    );
    addToast({ title: t("disconnect"), variant: "info" });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 animate-pulse rounded bg-slate-800" />
        <div className="h-4 w-full max-w-xl animate-pulse rounded bg-slate-800/60" />
        <div className="mt-6 space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-semibold text-white">{t("title")}</h1>
        <p className="text-sm text-slate-300">{t("subtitle")}</p>
        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-sm text-rose-200">
          {t("error")}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-white">{t("title")}</h1>
        <p className="mt-1 text-sm text-slate-300">{t("subtitle")}</p>
      </div>

      {accounts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-8 text-center text-sm text-slate-300">
          {t("empty")}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60">
                  <th
                    scope="col"
                    className="px-4 py-3 font-medium text-slate-300"
                  >
                    {t("provider")}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-medium text-slate-300"
                  >
                    {t("type")}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-medium text-slate-300"
                  >
                    {t("status")}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-medium text-slate-300"
                  >
                    {t("lastSync")}
                  </th>
                  <th scope="col" className="px-4 py-3">
                    <span className="sr-only">{t("connect")}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {accounts.map((acc) => (
                  <tr
                    key={acc.id}
                    className="border-b border-slate-800/80 transition hover:bg-slate-800/30"
                  >
                    <td className="px-4 py-3 font-medium text-slate-100">
                      {acc.provider}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {t(`types.${acc.type}`)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          acc.status === "connected"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : acc.status === "pending"
                              ? "bg-amber-500/20 text-amber-300"
                              : "bg-slate-600/40 text-slate-400"
                        }`}
                      >
                        {t(STATUS_KEYS[acc.status])}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {formatLastSync(acc.lastSyncAt)}
                    </td>
                    <td className="px-4 py-3">
                      {acc.status === "disconnected" ? (
                        <button
                          type="button"
                          onClick={() => handleConnect(acc.id)}
                          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-800"
                        >
                          {t("connect")}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleDisconnect(acc.id)}
                          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800"
                        >
                          {t("disconnect")}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
