import Link from "next/link";

export default function BrowsePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-black via-neutral-950 to-black px-6 text-center text-white">
      <div className="space-y-4">
        <h1 className="text-4xl font-semibold">Browse (coming soon)</h1>
        <p className="text-lg text-neutral-300">
          We&apos;re lining up your personalized recommendations.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
        >
          Log out
        </Link>
      </div>
    </div>
  );
}
