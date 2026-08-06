"use client";

import React from "react";
import { Crown } from "@phosphor-icons/react";

export default function Leaderboard() {
  return (
    <section id="leaderboard" className="py-24 bg-surface border-t border-border-dark">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest font-bold">
              <Crown size={16} /> High Performers
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              GLOBAL TOP RANKED ENGINEERS
            </h2>
          </div>
          <div className="text-xs font-mono text-muted bg-dark px-4 py-2 rounded-xl border border-border-dark">
            Updated: Live 2026 Season
          </div>
        </div>

        <div className="bg-card rounded-3xl border border-border-dark overflow-hidden shadow-xl">
          <div className="divide-y divide-border-dark">
            {/* Rank 1 */}
            <div className="p-4 sm:p-6 flex items-center justify-between hover:bg-surface/50 transition-colors">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-8 h-8 rounded-xl bg-accent text-white font-extrabold flex items-center justify-center text-sm font-mono">
                  01
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface border border-accent/40 flex items-center justify-center font-bold text-neutral-900 text-sm">
                    ED
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-neutral-900 flex items-center gap-2">
                      Elena Rostova <span className="px-2 py-0.5 rounded bg-accent/10 text-accent font-mono text-[10px]">Top 0.1%</span>
                    </h4>
                    <p className="text-xs text-muted">Senior AI Research Specialist</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-bold text-accent">99.4% Score</span>
                <span className="text-[11px] text-muted block">Artificial Intelligence</span>
              </div>
            </div>

            {/* Rank 2 */}
            <div className="p-4 sm:p-6 flex items-center justify-between hover:bg-surface/50 transition-colors">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-8 h-8 rounded-xl bg-surface border border-border-bright text-neutral-900 font-extrabold flex items-center justify-center text-sm font-mono">
                  02
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface border border-border-bright flex items-center justify-center font-bold text-neutral-900 text-sm">
                    MK
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-neutral-900">Marcus Chen</h4>
                    <p className="text-xs text-muted">Full Stack Systems Lead</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-bold text-neutral-900">98.8% Score</span>
                <span className="text-[11px] text-muted block">React & Fiber</span>
              </div>
            </div>

            {/* Rank 3 */}
            <div className="p-4 sm:p-6 flex items-center justify-between hover:bg-surface/50 transition-colors">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="w-8 h-8 rounded-xl bg-surface border border-border-bright text-neutral-900 font-extrabold flex items-center justify-center text-sm font-mono">
                  03
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface border border-border-bright flex items-center justify-center font-bold text-neutral-900 text-sm">
                    SJ
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-neutral-900">Sarah Jenkins</h4>
                    <p className="text-xs text-muted">Cloud Infrastructure Architect</p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-bold text-neutral-900">98.2% Score</span>
                <span className="text-[11px] text-muted block">Cybersecurity</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
