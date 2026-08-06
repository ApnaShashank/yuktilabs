"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { X, Trophy, Spinner } from "@phosphor-icons/react";

interface ProfileCompletionToastProps {
  completionPercent: number;
}

export default function ProfileCompletionToast({ completionPercent }: ProfileCompletionToastProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    // Check if user already dismissed it in this session
    const isDismissed = sessionStorage.getItem("dismiss-profile-setup");
    if (!isDismissed && completionPercent < 100) {
      setDismissed(false);
      // Wait 3 seconds after page load before showing the bottom toast
      const timer = setTimeout(() => {
        setVisible(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [completionPercent]);

  const handleDismiss = () => {
    setVisible(false);
    sessionStorage.setItem("dismiss-profile-setup", "true");
    setTimeout(() => {
      setDismissed(true);
    }, 300);
  };

  if (dismissed || completionPercent >= 100) return null;

  return (
    <div
      className={`fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-50 max-w-xs sm:max-w-sm w-full bg-card/95 backdrop-blur border border-border-dark p-5 rounded-3xl shadow-2xl transition-all duration-500 transform ${
        visible ? "translate-y-0 opacity-100 scale-100" : "translate-y-4 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      {/* Dismiss Action */}
      <button
        onClick={handleDismiss}
        className="absolute top-3.5 right-3.5 p-1 rounded-lg text-muted hover:text-neutral-900 transition-colors cursor-pointer"
        aria-label="Dismiss message"
      >
        <X size={14} weight="bold" />
      </button>

      {/* Alert Details */}
      <div className="space-y-4 text-left">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center text-accent shrink-0">
            <Trophy size={16} />
          </div>
          <div>
            <h4 className="text-xs font-heading font-extrabold text-neutral-900 uppercase tracking-wider">
              Profile Setup Setup
            </h4>
            <p className="text-[10px] text-muted">Complete details to verify account.</p>
          </div>
        </div>

        {/* Progress Display */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[10px] font-mono font-bold text-neutral-800">
            <span>Progress bar</span>
            <span>{completionPercent}%</span>
          </div>
          <div className="w-full bg-surface border border-border-dark h-2 rounded-full overflow-hidden">
            <div
              className="bg-accent h-full transition-all duration-500"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>

        {/* Action Link Button */}
        <div className="flex gap-2">
          <Link
            href="/dashboard/settings"
            onClick={() => setVisible(false)}
            className="flex-1 text-center py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider"
          >
            Complete Profile
          </Link>
          <button
            onClick={handleDismiss}
            className="px-4 py-2.5 rounded-xl bg-surface border border-border-dark text-neutral-800 font-bold text-xs hover:bg-card transition-colors uppercase tracking-wider"
          >
            Later
          </button>
        </div>
      </div>
    </div>
  );
}
