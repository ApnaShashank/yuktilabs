"use client";

import Link from "next/link";
import { useEffect } from "react";
import { House, ArrowsClockwise, Warning } from "@phosphor-icons/react";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard error:", error);
  }, [error]);

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-md w-full bg-card border border-border-dark rounded-3xl p-8 space-y-5 shadow-xl text-center">
        <div className="w-16 h-16 rounded-2xl bg-danger/10 border border-danger/25 flex items-center justify-center text-danger mx-auto">
          <Warning size={36} weight="fill" />
        </div>

        <div className="space-y-2">
          <h2 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">
            Failed to Load Page
          </h2>
          <p className="text-sm text-muted leading-relaxed">
            There was an error loading this section. Please try again or navigate to another page.
          </p>
          {error.digest && (
            <p className="text-[10px] font-mono text-muted">
              Ref: {error.digest}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={reset}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors uppercase tracking-wide cursor-pointer"
          >
            <ArrowsClockwise size={16} />
            <span>Retry</span>
          </button>
          <Link
            href="/dashboard"
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-900 font-bold text-sm hover:border-accent/40 transition-colors uppercase tracking-wide"
          >
            <House size={16} />
            <span>Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
