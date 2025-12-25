'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { AuthCard } from "./auth-card";

type AuthMode = "signin" | "signup";

type FormErrors = {
  email?: string;
  password?: string;
};

type AuthFormProps = {
  mode: AuthMode;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const apiBase = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000";

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { title, ctaLabel, footerText, footerHref, footerLabel } = useMemo(
    () =>
      mode === "signin"
        ? {
            title: "Sign In",
            ctaLabel: "Sign In",
            footerText: "New to VideoPlatform?",
            footerHref: "/signup",
            footerLabel: "Sign up now.",
          }
        : {
            title: "Sign Up",
            ctaLabel: "Create Account",
            footerText: "Already have an account?",
            footerHref: "/",
            footerLabel: "Sign in.",
          },
    [mode],
  );

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!emailPattern.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (password.trim().length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setIsSubmitting(true);
    const endpoint = mode === "signin" ? "/auth/login" : "/auth/signup";

    try {
      const response = await fetch(`${apiBase}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.detail ??
            (mode === "signin" ? "Unable to sign in." : "Unable to sign up."),
        );
      }

      await response.json();
      router.push("/browse");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unexpected error. Try again.";
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard
      title={title}
      subtitle="Unlimited movies, TV shows, and more. Watch anywhere. Cancel anytime."
      footerText={footerText}
      footerLinkLabel={footerLabel}
      footerHref={footerHref}
    >
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-neutral-200"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-md border border-white/10 bg-neutral-800/70 px-4 py-3 text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/50"
            placeholder="name@example.com"
            autoComplete="email"
          />
          {errors.email ? (
            <p className="text-sm text-red-400">{errors.email}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-neutral-200"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="w-full rounded-md border border-white/10 bg-neutral-800/70 px-4 py-3 text-white outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/50"
            placeholder="Enter your password"
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
          />
          {errors.password ? (
            <p className="text-sm text-red-400">{errors.password}</p>
          ) : null}
        </div>

        <div className="flex items-center justify-between text-sm text-neutral-300">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-white/20 bg-neutral-800/70 text-red-500 focus:ring-red-500"
            />
            Remember me
          </label>
          <Link
            href="/help"
            className="font-medium text-neutral-200 transition hover:text-white"
          >
            Need help?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-red-600 px-4 py-3 text-base font-semibold text-white shadow-md transition hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-75"
        >
          {isSubmitting ? "Please wait..." : ctaLabel}
        </button>

        {submitError ? (
          <p className="text-sm text-red-400">{submitError}</p>
        ) : null}
      </form>
    </AuthCard>
  );
}
