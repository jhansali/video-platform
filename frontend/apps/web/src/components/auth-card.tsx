import Link from "next/link";
import { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  subtitle?: string;
  footerText: string;
  footerLinkLabel: string;
  footerHref: string;
  children: ReactNode;
};

export function AuthCard({
  title,
  subtitle,
  footerText,
  footerLinkLabel,
  footerHref,
  children,
}: AuthCardProps) {
  return (
    <div className="w-full max-w-md rounded-md border border-white/10 bg-neutral-900/70 p-8 shadow-2xl backdrop-blur">
      <div className="space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold text-white">{title}</h1>
          {subtitle ? (
            <p className="text-base leading-6 text-neutral-300">{subtitle}</p>
          ) : null}
        </header>

        {children}

        <p className="text-sm text-neutral-300">
          {footerText}{" "}
          <Link
            href={footerHref}
            className="font-semibold text-white transition hover:underline"
          >
            {footerLinkLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}
