"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

type FeatureGateProps = {
  isLocked: boolean;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  children: React.ReactNode;
};

export default function FeatureGate({
  isLocked,
  title,
  description,
  ctaLabel,
  ctaHref,
  children,
}: FeatureGateProps) {
  const locale = useLocale();
  const t = useTranslations("featureGate");

  const resolvedCtaLabel = ctaLabel ?? t("cta");
  const resolvedCtaHref = ctaHref ?? `/${locale}/billing`;

  if (!isLocked) {
    return <>{children}</>;
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40">
      <div className="pointer-events-none opacity-40">{children}</div>
      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/75 px-6 text-center">
        <div className="max-w-sm space-y-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            {t("badge")}
          </p>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-slate-400">{description}</p>
          <Link
            href={resolvedCtaHref}
            className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            {resolvedCtaLabel}
          </Link>
        </div>
      </div>
    </div>
  );
}
