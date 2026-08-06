"use client";

import React, { useState } from "react";
import { Question, CaretDown } from "@phosphor-icons/react";

const FAQ_ITEMS = [
  {
    q: "Do I have to watch video courses before taking an assessment?",
    a: "No. YuktiLabs strictly operates as a skill validation platform. If you already possess hands-on knowledge in AI, Python, React, or Cloud architecture, you can directly launch the proctored assessment immediately without sitting through hours of introductory lectures.",
  },
  {
    q: "How does certificate verification work?",
    a: "Each certificate issued generates a unique cryptographic SHA-256 hash stored in our public verification database. Anyone (employers, recruiters, clients) can scan the printed QR code or enter the Certificate ID into our verification engine to view the verified candidate name, score, issue date, and pass status.",
  },
  {
    q: "What happens if I don't pass the assessment on my first try?",
    a: "If you do not achieve the 80% passing threshold, you will receive a detailed category topic feedback report showing areas for improvement. You can retake the assessment after a 24-hour cooling-off period with a newly randomized set of questions.",
  },
  {
    q: "Are assessments proctored and anti-cheat protected?",
    a: "Yes. All assessments utilize browser window tab monitoring, strict per-question time limits, and randomized question pool variations to ensure zero cheating and maintain high industry trust for our certificates.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-surface border-t border-border-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest font-bold">
            <Question size={16} /> FAQ
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-neutral-900 tracking-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-card rounded-2xl border border-border-dark overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleIndex(idx)}
                  className="w-full p-6 text-left font-heading font-bold text-base sm:text-lg text-neutral-900 flex items-center justify-between gap-4 hover:text-accent transition-colors"
                >
                  <span>{item.q}</span>
                  <CaretDown
                    size={20}
                    className={`text-accent transition-transform duration-300 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-muted leading-relaxed border-t border-border-dark/50 pt-4 animate-in fade-in duration-200">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
