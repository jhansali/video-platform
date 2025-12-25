import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export default function SignupPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-neutral-950 to-black" />
      <div className="absolute inset-0 opacity-50 [background:radial-gradient(circle_at_20%_20%,rgba(255,0,0,0.2),transparent_35%),radial-gradient(circle_at_80%_0,rgba(255,255,255,0.08),transparent_25%),radial-gradient(circle_at_40%_80%,rgba(255,0,0,0.18),transparent_30%)]" />

      <header className="relative z-10 flex items-center justify-between px-6 py-6 sm:px-10">
        <Link
          href="/"
          className="text-2xl font-semibold tracking-tight transition hover:opacity-80"
        >
          <span className="text-red-600">Video</span>Platform
        </Link>
        <Link
          href="/"
          className="rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
        >
          Sign In
        </Link>
      </header>

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-120px)] w-full max-w-3xl flex-col items-center justify-center px-6 pb-12 pt-4 text-center sm:px-10">
        <div className="w-full max-w-xl space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Create your account to start watching.
            </h1>
            <p className="text-lg text-neutral-200 sm:text-xl">
              Join VideoPlatform and start exploring without limits.
            </p>
          </div>
          <AuthForm mode="signup" />
        </div>
      </main>
    </div>
  );
}
