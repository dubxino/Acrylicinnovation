"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-AE">
      <body>
        <main className="mx-auto w-full max-w-3xl px-5 py-20 sm:px-8">
          <h1 className="text-4xl font-semibold tracking-tight">
            The website could not load
          </h1>
          <p className="mt-4 max-w-xl leading-7">
            Please try loading the website again.
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-8 min-h-11 border border-black bg-black px-5 py-2.5 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
