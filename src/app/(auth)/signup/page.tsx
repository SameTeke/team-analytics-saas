"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useAuth } from "@/contexts/AuthContext";

const signupSchema = z
  .object({
    name: z.string().min(2, "Enter your full name."),
    email: z.string().email("Enter a valid email."),
    password: z.string().min(8, "Use at least 8 characters."),
    confirmPassword: z.string().min(8, "Confirm your password."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const { isAuthenticated, isInitializing, signupWithEmail } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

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
      router.replace("/");
    }
  }, [isAuthenticated, isInitializing, router]);

  const onSubmit = async (values: SignupFormValues) => {
    setSubmitError(null);
    try {
      await signupWithEmail(values.name, values.email, values.password);
      router.replace("/onboarding");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong."
      );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Get started
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white">
          Create your workspace
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          This is a mock sign-up flow. We simulate loading and validation
          messages without a real backend.
        </p>
      </div>

      <form
        className="space-y-4"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-300" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Avery Jordan"
            className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            {...register("name")}
          />
          {errors.name ? (
            <p className="text-xs text-rose-400">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-300" htmlFor="email">
            Work email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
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
            Password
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
            Confirm password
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
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Already have an account?</span>
        <Link
          href="/login"
          className="font-medium text-indigo-300 hover:text-indigo-200"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}
