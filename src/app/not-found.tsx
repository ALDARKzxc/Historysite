import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="text-4xl font-semibold text-ink">Topic not found</h1>
      <p className="max-w-xl text-base leading-7 text-slate-500">
        The route does not match the current curriculum map. Return to the main atlas and continue from the timeline.
      </p>
      <Link href="/" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-soft">
        Return home
      </Link>
    </main>
  );
}

