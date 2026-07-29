"use client";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
      <h1 className="text-4xl font-semibold tracking-tight text-neutral-950">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-xl text-neutral-600">
        The page could not be displayed. Please try again.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 min-h-11 bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-neutral-800"
      >
        Try again
      </button>
    </section>
  );
}
