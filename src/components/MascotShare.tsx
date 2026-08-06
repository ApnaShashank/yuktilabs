"use client";

import React from "react";
import { ShareNetwork, WhatsappLogo } from "@phosphor-icons/react";

export default function MascotShare() {
  return (
    <section className="py-12 bg-dark">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-card rounded-3xl p-8 border border-border-dark flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          
          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

          {/* Left Text */}
          <div className="space-y-4 max-w-xl text-left">
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 uppercase tracking-tight">
              Share the Challenge
            </h3>
            <p className="text-sm text-muted">
              Assessment is always better with peers. Invite your colleagues to compete in speed duels and track your leaderboard ranks.
            </p>
            <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase font-bold">
              <span>Earn 100 Yukti-Pies</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span>Get 50 bonus XP</span>
            </div>
            
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => alert("Invite link copied to clipboard!")}
                className="px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-all flex items-center gap-2"
              >
                <WhatsappLogo size={18} weight="bold" />
                <span>Invite Friend</span>
              </button>
              <button
                onClick={() => alert("Share options triggered.")}
                className="p-3.5 rounded-2xl bg-surface border border-border-dark text-neutral-900 hover:border-accent/40 hover:bg-card transition-all"
                aria-label="Share challenge"
              >
                <ShareNetwork size={18} />
              </button>
            </div>
          </div>

          {/* Right Mascot (Cute Hand-Drawn Lightning Mascot using SVG) */}
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-accent drop-shadow-glow-sm">
              {/* Lightning Body */}
              <polygon
                points="45,5 75,5 50,45 80,45 25,95 45,55 15,55"
                fill="currentColor"
                stroke="#121212"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Animated Eyes */}
              <ellipse cx="44" cy="45" rx="3" ry="5" fill="#121212" />
              <ellipse cx="58" cy="43" rx="3" ry="5" fill="#121212" />
              {/* Eye brows */}
              <path d="M39 39 L47 43" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M63 37 L55 41" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" />
              {/* Mouth */}
              <path d="M46 52 Q50 56 54 51" stroke="#121212" strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* Little arms/legs */}
              <path d="M25,55 Q15,62 10,60" stroke="#121212" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M68,48 Q78,52 82,49" stroke="#121212" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
          </div>

        </div>
      </div>
    </section>
  );
}
