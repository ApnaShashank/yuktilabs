"use client";

import React, { useState } from "react";
import { Clock, Trophy, Flame, ShieldCheck, ArrowRight, Calendar } from "@phosphor-icons/react";

interface DashboardProps {
  onOpenVerifyModalWithId: (id: string) => void;
}

export default function Dashboard({ onOpenVerifyModalWithId }: DashboardProps) {
  const [certId, setCertId] = useState("");

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (certId.trim()) {
      onOpenVerifyModalWithId(certId.trim());
    }
  };

  return (
    <section className="py-12 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Bento Box Grid (3-column grid structure) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card A: Daily Challenges (2x Wide, Row 1) */}
          <div className="md:col-span-2 bg-card rounded-3xl p-6 border border-border-dark flex flex-col justify-between relative overflow-hidden group hover:border-accent/40 transition-all">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="font-heading font-extrabold text-xl text-neutral-900 tracking-tight uppercase">
                  Daily Challenges
                </h4>
                <p className="text-xs text-muted">Complete assessments to earn rewards</p>
              </div>
              <div className="px-3 py-1.5 rounded-full bg-danger/10 text-danger border border-danger/30 font-mono text-xs font-bold flex items-center gap-1">
                <Clock size={14} />
                <span>01:36</span>
              </div>
            </div>

            {/* Progress Bar Pill */}
            <div className="bg-surface rounded-2xl p-4 border border-border-dark flex items-center justify-between gap-4">
              <div className="flex-1 flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-accent/15 text-accent font-mono text-xs font-bold">
                  0/6
                </span>
                <div className="flex-1 bg-dark rounded-full h-3 overflow-hidden border border-border-dark">
                  <div className="bg-accent h-full rounded-full" style={{ width: "10%" }}></div>
                </div>
              </div>
              <Trophy size={20} className="text-accent" />
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-muted">
              <span>Next challenge unlocks in 2 hours</span>
              <a href="#assessments" className="text-accent hover:underline flex items-center gap-1 font-bold">
                <span>Play Now</span>
                <ArrowRight size={12} weight="bold" />
              </a>
            </div>
          </div>

          {/* Card B: Streak Widget (1x Wide, Row 1) */}
          <div className="bg-accent rounded-3xl p-6 flex flex-col justify-between text-white relative overflow-hidden group hover:scale-[1.01] transition-transform shadow-glow-sm">
            <div className="flex justify-between items-start">
              <div>
                <span className="px-3 py-1 rounded-full bg-black/10 text-xs font-mono font-bold uppercase tracking-wider text-white">
                  You did it!!
                </span>
                <h4 className="font-heading font-extrabold text-3xl mt-4 tracking-tight text-white">
                  125 Days
                </h4>
                <p className="text-xs text-orange-100 font-medium">Daily Assessment Streak</p>
              </div>
              <Flame size={48} className="text-white fill-white opacity-85" />
            </div>

            <button
              onClick={() => {
                const el = document.getElementById("leaderboard");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-6 w-full py-3 rounded-2xl bg-white text-accent text-xs font-extrabold hover:bg-neutral-50 transition-colors uppercase tracking-wider shadow-sm"
            >
              Add Widget +
            </button>
          </div>

          {/* Card C: Quick Certificate Verification Search (1x Wide, Row 2) */}
          <div className="bg-card rounded-3xl p-6 border border-border-dark flex flex-col justify-between hover:border-accent/40 transition-all">
            <div>
              <h4 className="font-heading font-extrabold text-lg text-neutral-900 tracking-tight uppercase mb-1">
                Lookup ID
              </h4>
              <p className="text-xs text-muted mb-4">Validate any candidate credentials</p>
              
              <form onSubmit={handleVerifySubmit} className="space-y-3">
                <input
                  type="text"
                  value={certId}
                  onChange={(e) => setCertId(e.target.value)}
                  placeholder="YUKTI-2026-..."
                  className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border-dark text-neutral-900 font-mono text-xs focus:outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-colors flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck size={16} />
                  <span>Verify Status</span>
                </button>
              </form>
            </div>
            
            <span className="text-[10px] text-muted block mt-4">
              Protected by cryptographic signatures
            </span>
          </div>

          {/* NEW Card D: Monthly Quest Banner (2x Wide, Row 2) */}
          <div className="md:col-span-2 bg-card rounded-3xl p-6 border border-border-dark flex flex-col justify-between relative overflow-hidden group hover:border-accent/40 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 border border-purple-500/20 text-[9px] font-mono font-bold tracking-wide uppercase">
                  Active Season Quest
                </span>
                <h4 className="font-heading font-extrabold text-xl text-neutral-900 tracking-tight uppercase mt-2">
                  CONSTELLATION OF RHYTHMS
                </h4>
                <p className="text-xs text-muted">Complete goals to unlock seasonal credentials</p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted font-mono">
                <Calendar size={14} />
                <span>27 days left</span>
              </div>
            </div>

            {/* Checkbox grid progress indicators */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-neutral-900">
                <span>Earn 25 Quest Points</span>
                <span className="font-mono text-accent">08 / 25</span>
              </div>
              {/* Symmetrical checkbox grid */}
              <div className="grid gap-1.5 h-6" style={{ gridTemplateColumns: "repeat(25, minmax(0, 1fr))" }}>
                {[...Array(25)].map((_, i) => {
                  const isCompleted = i < 8;
                  return (
                    <div
                      key={i}
                      className={`h-full rounded-md border transition-all ${
                        isCompleted
                          ? "bg-accent border-accent shadow-glow-xs"
                          : "bg-surface border-border-dark"
                      }`}
                    ></div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-border-dark flex items-center justify-between text-[11px] text-muted">
              <span>Required: Pass any 5 assessments</span>
              <a href="#assessments" className="text-accent font-bold hover:underline">
                Explore Paths &rarr;
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
