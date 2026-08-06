import Link from "next/link";
import { House, MagnifyingGlass, ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-dark flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-lg w-full space-y-8">
        {/* Logo */}
        <div className="flex justify-center">
          <Link href="/" className="relative flex items-center h-12 w-32 overflow-hidden">
            <img
              src="/full-logo.png"
              alt="YuktiLabs"
              className="absolute left-0 top-1/2 -translate-y-1/2 scale-[1.2] w-full object-contain"
              loading="lazy"
            />
          </Link>
        </div>

        {/* Error Code */}
        <div className="space-y-2">
          <p className="text-[120px] font-heading font-extrabold leading-none text-accent/20 select-none">
            404
          </p>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 uppercase -mt-4">
            Page Not Found
          </h1>
          <p className="text-sm text-muted leading-relaxed max-w-sm mx-auto">
            The page you are looking for doesn&apos;t exist, was moved, or is temporarily unavailable.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors shadow-glow-sm uppercase tracking-wide"
          >
            <House size={16} />
            <span>Go to Home</span>
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-card border border-border-dark text-neutral-900 font-bold text-sm hover:border-accent/40 transition-colors uppercase tracking-wide"
          >
            <span>Dashboard</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        {/* Help text */}
        <p className="text-xs text-muted">
          Lost? Try{" "}
          <Link href="/dashboard/assessments" className="text-accent hover:underline font-semibold">
            browsing assessments
          </Link>{" "}
          or{" "}
          <Link href="/verify" className="text-accent hover:underline font-semibold">
            verifying a certificate
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
