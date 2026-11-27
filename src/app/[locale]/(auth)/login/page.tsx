"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useAuth, AUTH_ERROR_CODES } from "@/contexts/AuthContext";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";

type LoginFormValues = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();
  const locale = useLocale();
  const { isAuthenticated, isInitializing, login, loginWithEmail } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const t = useTranslations("Login");

  const signupHref = useMemo(
    () => `/${locale}/signup`,
    [locale]
  );
  const loginSchema = useMemo(
    () =>
      z.object({
        email: z.string().email(t("validation.email")),
        password: z.string().min(6, t("validation.password")),
      }),
    [t]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (!isInitializing && isAuthenticated) {
      router.replace(`/${locale}/overview`);
    }
  }, [isAuthenticated, isInitializing, locale, router]);

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitError(null);
    try {
      await loginWithEmail(values.email, values.password);
      router.replace(`/${locale}/overview`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "";
      setSubmitError(
        message === AUTH_ERROR_CODES.INVALID_CREDENTIALS
          ? t("errors.invalidCredentials")
          : t("genericError")
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            {t("welcomeBack")}
          </p>
          <LanguageSwitcher className="flex items-center gap-2" />
        </div>
        <h1 className="text-2xl font-semibold text-white">{t("title")}</h1>
        <p className="text-sm text-slate-300">{t("subtitle")}</p>
        <p className="mt-3 rounded-lg border border-slate-700 bg-slate-900/50 px-3 py-2 text-xs text-slate-300">
          <button type="button" onClick={login} className="font-semibold text-indigo-300 hover:underline">{t("proHint")}</button>
        </p>
      </div>

      <form
        className="space-y-4"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-300" htmlFor="email">
            {t("workEmail")}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t("placeholderEmail")}
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            {...register("email")}
          />
          {errors.email ? (
            <p className="text-xs text-rose-400">{errors.email.message}</p>
          ) : null}
        </div>

        <div className="space-y-1">
          <label
            className="text-xs font-medium text-slate-300"
            htmlFor="password"
          >
            {t("password")}
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            {...register("password")}
          />
          {errors.password ? (
            <p className="text-xs text-rose-400">{errors.password.message}</p>
          ) : null}
        </div>

        {submitError ? (
          <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
            {submitError}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? t("submitting") : t("submit")}
        </button>
      </form>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>{t("needAccount")}</span>
        <Link
          href={signupHref}
          className="font-medium text-indigo-300 hover:text-indigo-200"
        >
          {t("createOne")}
        </Link>
      </div>
    </div>
  );
}
