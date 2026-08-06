"use client";

import React from "react";

interface FinalCtaProps {
  onOpenVerifyModal: () => void;
}

export default function FinalCta({ onOpenVerifyModal }: FinalCtaProps) {
  return (
    <section className="py-24 bg-dark relative border-t border-border-dark overflow-hidden">
      <div className="absolute inset-0 bg-accent/5 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
        <h2 className="font-heading font-extrabold text-4xl sm:text-6xl text-neutral-900 tracking-tight leading-tight">
          READY TO PROVE YOUR SKILLS?
        </h2>

        <p className="text-base sm:text-lg text-muted max-w-xl mx-auto">
          Join over 100,000+ engineers demonstrating their capabilities. Select an assessment and earn your skill certificate today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href="#assessments"
            className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-accent text-white font-extrabold text-base hover:bg-accent-hover transition-all duration-300 hover:shadow-glow-md"
          >
            Start Assessment Now
          </a>
          <button
            onClick={onOpenVerifyModal}
            className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-white border border-border-bright text-neutral-900 font-bold text-base hover:bg-surface transition-all"
          >
            Certificate Lookup
          </button>
        </div>
      </div>
    </section>
  );
}
