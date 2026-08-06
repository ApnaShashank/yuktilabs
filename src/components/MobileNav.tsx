"use client";

import React from "react";
import { Sword, Trophy, Calendar, FileText, DotsThree } from "@phosphor-icons/react";

export default function MobileNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface border-t border-border-dark py-2 px-6 flex md:hidden items-center justify-between text-muted shadow-2xl">
      <a href="#assessments" className="flex flex-col items-center gap-1 text-[10px] font-bold text-accent">
        <Sword size={20} weight="fill" className="text-accent" />
        <span>ARENA</span>
      </a>

      <a href="#leaderboard" className="flex flex-col items-center gap-1 text-[10px] font-bold hover:text-neutral-900 transition-colors">
        <Trophy size={20} />
        <span>COMPETE</span>
      </a>

      <a href="#demo" className="flex flex-col items-center gap-1 text-[10px] font-bold relative hover:text-neutral-900 transition-colors">
        <Calendar size={20} />
        <span className="absolute top-0 right-1 w-4 h-4 rounded-full bg-danger text-white text-[8px] font-extrabold flex items-center justify-center">
          3
        </span>
        <span>QUESTS</span>
      </a>

      <a href="#certificates" className="flex flex-col items-center gap-1 text-[10px] font-bold hover:text-neutral-900 transition-colors">
        <FileText size={20} />
        <span>FEED</span>
      </a>

      <a href="#faq" className="flex flex-col items-center gap-1 text-[10px] font-bold hover:text-neutral-900 transition-colors">
        <DotsThree size={20} weight="bold" />
        <span>MORE</span>
      </a>
    </div>
  );
}
