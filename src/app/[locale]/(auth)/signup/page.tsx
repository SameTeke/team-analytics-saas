"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useAuth, AUTH_ERROR_CODES } from "@/contexts/AuthContext";

type SignupFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function SignupPage() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Signup");
  const { isAuthenticated, isInitializing, signupWithEmail } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const loginHref = useMemo(() => `/${locale}/login`, [locale]);
  const signupSchema = useMemo(
    () =>
      z
        .object({
          name: z.string().min(2, t("validation.name")),
          email: z.string().email(t("validation.email")),
          password: z.string().min(8, t("validation.password")),
          confirmPassword: z.string().min(8, t("validation.confirmPassword")),
        })
        .refine((data) => data.password === data.confirmPassword, {
          message: t("validation.passwordMatch"),
          path: ["confirmPassword"],
        }),
    [t]
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (!isInitializing && isAuthenticated) {
      router.replace(`/${locale}/overview`);
    }
  }, [isAuthenticated, isInitializing, locale, router]);

  const onSubmit = async (values: SignupFormValues) => {
    setSubmitError(null);
    try {
      await signupWithEmail(values.name, values.email, values.password);
      router.replace(`/${locale}/onboarding`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "";
      const translated =
        message === AUTH_ERROR_CODES.EMAIL_TAKEN
          ? t("errors.emailTaken")
          : message === AUTH_ERROR_CODES.PASSWORD_TOO_SHORT
            ? t("errors.passwordTooShort")
            : t("genericError");
      setSubmitError(translated);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
          {t("eyebrow")}
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          {t("title")}
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          {t("subtitle")}
        </p>
      </div>

      <form
        className="space-y-4"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-300" htmlFor="name">
            {t("fullName")}
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder={t("placeholderName")}
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            {...register("name")}
          />
          {errors.name ? (
            <p className="text-xs text-rose-400">{errors.name.message}</p>
          ) : null}
        </div>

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
            autoComplete="new-password"
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            {...register("password")}
          />
          {errors.password ? (
            <p className="text-xs text-rose-400">{errors.password.message}</p>
          ) : null}
        </div>

        <div className="space-y-1">
          <label
            className="text-xs font-medium text-slate-300"
            htmlFor="confirmPassword"
          >
            {t("confirmPassword")}
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword ? (
            <p className="text-xs text-rose-400">
              {errors.confirmPassword.message}
            </p>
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
        <span>{t("hasAccount")}</span>
        <Link
          href={loginHref}
          className="font-medium text-indigo-300 hover:text-indigo-200"
        >
          {t("signIn")}
        </Link>
      </div>
    </div>
  );
}
