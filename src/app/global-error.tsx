"use client";

import Link from "next/link";
import { useEffect } from "react";
import { House, ArrowsClockwise, Warning } from "@phosphor-icons/react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to an error reporting service in production
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="min-h-screen bg-dark flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-danger/5 rounded-full blur-[120px]" />
          </div>

          <div className="relative z-10 max-w-md w-full space-y-8">
            <div className="flex justify-center">
              <Link href="/" className="relative flex items-center h-12 w-32 overflow-hidden">
                <img
                  src="/full-logo.png"
                  alt="YuktiLabs"
                  className="absolute left-0 top-1/2 -translate-y-1/2 scale-[1.2] w-full object-contain"
                />
              </Link>
            </div>

            <div className="bg-card border border-border-dark rounded-3xl p-8 space-y-5 shadow-xl">
              <div className="w-16 h-16 rounded-2xl bg-danger/10 border border-danger/25 flex items-center justify-center text-danger mx-auto">
                <Warning size={36} weight="fill" />
              </div>

              <div className="space-y-2">
                <h1 className="font-heading font-extrabold text-2xl text-neutral-900 uppercase">
                  Something went wrong
                </h1>
                <p className="text-sm text-muted leading-relaxed">
                  An unexpected error occurred. Our team has been notified. Please try again or return to the dashboard.
                </p>
                {error.digest && (
                  <p className="text-[10px] font-mono text-muted">
                    Error ID: {error.digest}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={reset}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors uppercase tracking-wide cursor-pointer"
                >
                  <ArrowsClockwise size={16} />
                  <span>Try Again</span>
                </button>
                <Link
                  href="/"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-900 font-bold text-sm hover:border-accent/40 transition-colors uppercase tracking-wide"
                >
                  <House size={16} />
                  <span>Go Home</span>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
