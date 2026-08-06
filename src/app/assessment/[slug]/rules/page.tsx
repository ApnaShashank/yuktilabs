"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldWarning, Timer, EyeClosed, CheckSquare, Square } from "@phosphor-icons/react";

export default function ExamRulesPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [agreed, setAgreed] = useState(false);

  const handleLaunch = () => {
    if (agreed) {
      router.push(`/assessment/${slug}/start`);
    }
  };

  return (
    <main className="min-h-screen bg-dark py-12 px-4 sm:px-6 lg:px-8 text-left flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-2xl bg-card border border-border-dark rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl"
      >
        
        {/* Back navigation */}
        <Link
          href={`/assessment/${slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-neutral-900 transition-colors uppercase font-mono"
        >
          <ArrowLeft size={14} /> Back to Details
        </Link>

        {/* Warning Header */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-accent shrink-0">
            <ShieldWarning size={28} />
          </div>
          <div>
            <h1 className="font-heading font-extrabold text-2xl text-neutral-900 uppercase">
              Test Instructions & Rules
            </h1>
            <p className="text-xs text-muted">
              YuktiLabs secures test integrity using active security patterns.
            </p>
          </div>
        </div>

        {/* Rules Checklist */}
        <div className="space-y-4 border-y border-border-dark py-6">
          
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-lg bg-surface border border-border-dark flex items-center justify-center text-neutral-800 shrink-0 font-mono text-xs font-bold">1</div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900 uppercase">No Copy-Paste Allowed</h4>
              <p className="text-xs text-muted leading-relaxed">
                Copying text or pasting answers into the code input block is automatically blocked.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-lg bg-surface border border-border-dark flex items-center justify-center text-neutral-800 shrink-0 font-mono text-xs font-bold">2</div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900 uppercase">Window Switch Warning</h4>
              <p className="text-xs text-muted leading-relaxed">
                Leaving the browser tab, minimizing, or exiting fullscreen will show warnings and exit your test session, allowing you to resume later.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-lg bg-surface border border-border-dark flex items-center justify-center text-neutral-800 shrink-0 font-mono text-xs font-bold">3</div>
            <div>
              <h4 className="text-sm font-bold text-neutral-900 uppercase">Countdown Clock & Auto-Save</h4>
              <p className="text-xs text-muted leading-relaxed">
                The test ends instantly once the timer counts down to zero, triggering automated test submission. Answers are periodically auto-saved.
              </p>
            </div>
          </div>

        </div>

        {/* Agree Checkbox */}
        <div className="flex items-start gap-3 cursor-pointer" onClick={() => setAgreed(!agreed)}>
          <button className="text-accent shrink-0 focus:outline-none">
            {agreed ? <CheckSquare size={22} weight="fill" /> : <Square size={22} />}
          </button>
          <span className="text-xs text-neutral-800 font-medium leading-relaxed select-none">
            I understand these instructions and verify that I will take the test independently.
          </span>
        </div>

        {/* Start button */}
        <button
          onClick={handleLaunch}
          disabled={!agreed}
          className={`w-full py-3.5 rounded-2xl font-extrabold text-sm transition-all duration-300 uppercase tracking-wider ${
            agreed
              ? "bg-accent text-white hover:bg-accent-hover shadow-glow-sm cursor-pointer"
              : "bg-surface border border-border-dark text-muted cursor-not-allowed"
          }`}
        >
          Start Test
        </button>

      </motion.div>
    </main>
  );
}
