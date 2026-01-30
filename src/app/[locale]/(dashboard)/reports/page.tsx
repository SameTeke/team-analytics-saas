"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/components/ui/ToastProvider";
import Skeleton from "@/components/ui/Skeleton";
import { fetchJson } from "@/lib/api/fetchJson";
import type {
  Report,
  ReportStatus,
  Card,
  ReportsResponse,
  CardsResponse,
} from "@/types/api";

const REPORT_STATUS_KEYS: Record<ReportStatus, string> = {
  draft: "statusDraft",
  published: "statusPublished",
  archived: "statusArchived",
};

export default function ReportsPage() {
  const t = useTranslations("reports");
  const { addToast } = useToast();
  const [reports, setReports] = useState<Report[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [isLoadingReports, setIsLoadingReports] = useState(true);
  const [isLoadingCards, setIsLoadingCards] = useState(true);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [isCreatingReport, setIsCreatingReport] = useState(false);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [isUpdatingCard, setIsUpdatingCard] = useState(false);

  useEffect(() => {
    const ac = new AbortController();
    const load = async () => {
      try {
        const [reportsRes, cardsRes] = await Promise.all([
          fetchJson<ReportsResponse>("/api/reports", { signal: ac.signal, cache: "no-store" }),
          fetchJson<CardsResponse>("/api/cards", { signal: ac.signal, cache: "no-store" }),
        ]);
        setReports(reportsRes.data.reports);
        setCards(cardsRes.data.cards);
      } catch (e) {
        if ((e as Error).name !== "AbortError") {
          setReports([]);
          setCards([]);
        }
      } finally {
        setIsLoadingReports(false);
        setIsLoadingCards(false);
      }
    };
    load();
    return () => ac.abort();
  }, []);

  const handleNewReport = async () => {
    setIsCreatingReport(true);
    try {
      const report = await fetchJson<Report>("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: `Rapor ${reports.length + 1}` }),
        cache: "no-store",
      });
      setReports((prev) => [...prev, report]);
      addToast({ title: t("toastReportCreated"), variant: "success" });
    } catch {
      addToast({ title: t("error"), variant: "error" });
    } finally {
      setIsCreatingReport(false);
    }
  };

  const handleAddCard = async () => {
    setIsAddingCard(true);
    try {
      const card = await fetchJson<Card>("/api/cards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: `Kart ${cards.length + 1}`, description: "" }),
        cache: "no-store",
      });
      setCards((prev) => [...prev, card]);
      addToast({ title: t("toastCardAdded"), variant: "success" });
    } catch {
      addToast({ title: t("error"), variant: "error" });
    } finally {
      setIsAddingCard(false);
    }
  };

  const handleUpdateCard = async () => {
    const id = selectedCardId;
    if (!id) return;
    setIsUpdatingCard(true);
    try {
      const card = cards.find((c) => c.id === id);
      const updated = await fetchJson<Card>("/api/cards", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          title: card ? `${card.title} ${t("updatedSuffix")}` : t("cardsTitle"),
          description: card?.description ?? "",
        }),
        cache: "no-store",
      });
      setCards((prev) => prev.map((c) => (c.id === id ? updated : c)));
      setSelectedCardId(null);
      addToast({ title: t("toastCardUpdated"), variant: "success" });
    } catch {
      addToast({ title: t("error"), variant: "error" });
    } finally {
      setIsUpdatingCard(false);
    }
  };

  return (
    <section className="space-y-8">
      <header className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          {t("eyebrow")}
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">{t("title")}</h1>
        <p className="mt-2 text-sm text-slate-300">{t("subtitle")}</p>
      </header>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-white">{t("reportsTitle")}</h2>
          <button
            type="button"
            onClick={handleNewReport}
            disabled={isCreatingReport}
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400 disabled:opacity-50"
          >
            {isCreatingReport ? "..." : t("newReport")}
          </button>
        </div>
        {isLoadingReports ? (
          <div className="mt-6 space-y-3">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : reports.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-sm text-slate-300">
            {t("emptyReports")}
          </div>
        ) : (
          <ul className="mt-6 space-y-3">
            {reports.map((r) => (
              <li
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/40 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-100">{r.title}</p>
                  <p className="text-xs text-slate-400">
                    {t("status")}: {t(REPORT_STATUS_KEYS[r.status])} · {t("createdAt")}:{" "}
                    {new Date(r.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-white">{t("cardsTitle")}</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleAddCard}
              disabled={isAddingCard}
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400 disabled:opacity-50"
            >
              {isAddingCard ? "..." : t("addCard")}
            </button>
            <button
              type="button"
              onClick={handleUpdateCard}
              disabled={!selectedCardId || isUpdatingCard}
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800 disabled:opacity-50"
            >
              {isUpdatingCard ? "..." : t("updateCard")}
            </button>
          </div>
        </div>
        {isLoadingCards ? (
          <div className="mt-6 space-y-3">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        ) : cards.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-sm text-slate-300">
            {t("emptyCards")}
          </div>
        ) : (
          <ul className="mt-6 space-y-3">
            {cards.map((c) => (
              <li
                key={c.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedCardId(c.id)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedCardId(c.id)}
                className={`cursor-pointer rounded-xl border px-4 py-3 transition ${
                  selectedCardId === c.id
                    ? "border-indigo-500 bg-indigo-500/10"
                    : "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                }`}
              >
                <p className="text-sm font-semibold text-slate-100">{c.title}</p>
                <p className="text-xs text-slate-400">
                  {t("description")}: {c.description || "—"} · {t("updatedAt")}:{" "}
                  {new Date(c.updatedAt).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
        {cards.length > 0 && !selectedCardId && (
          <p className="mt-2 text-xs text-slate-500">{t("selectCard")}</p>
        )}
      </div>
    </section>
  );
}
