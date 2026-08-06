"use client";

import React, { useState, useEffect, useRef } from "react";

export default function Metrics() {
  const [counts, setCounts] = useState({ categories: 0, certs: 0, questions: 0, accuracy: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);
  const countedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !countedRef.current) {
          countedRef.current = true;
          let step = 0;
          const timer = setInterval(() => {
            step++;
            setCounts({
              categories: Math.min(50, Math.ceil(step * (50 / 30))),
              certs: Math.min(100, Math.ceil(step * (100 / 30))),
              questions: Math.min(500, Math.ceil(step * (500 / 30))),
              accuracy: Math.min(99, Math.ceil(step * (99 / 30))),
            });
            if (step >= 30) clearInterval(timer);
          }, 30);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 bg-surface border-y border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          <div className="space-y-2 text-center lg:text-left border-l-2 border-accent/40 pl-6">
            <div className="font-heading font-extrabold text-4xl sm:text-5xl text-neutral-900 tracking-tight">
              <span>{counts.categories}</span>
              <span className="text-accent">+</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted">
              Assessment Categories
            </p>
          </div>

          <div className="space-y-2 text-center lg:text-left border-l-2 border-accent/40 pl-6">
            <div className="font-heading font-extrabold text-4xl sm:text-5xl text-neutral-900 tracking-tight">
              <span>{counts.certs}</span>
              <span className="text-accent">K+</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted">
              Certificates Issued
            </p>
          </div>

          <div className="space-y-2 text-center lg:text-left border-l-2 border-accent/40 pl-6">
            <div className="font-heading font-extrabold text-4xl sm:text-5xl text-neutral-900 tracking-tight">
              <span>{counts.questions}</span>
              <span className="text-accent">K+</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted">
              Questions Answered
            </p>
          </div>

          <div className="space-y-2 text-center lg:text-left border-l-2 border-accent/40 pl-6">
            <div className="font-heading font-extrabold text-4xl sm:text-5xl text-neutral-900 tracking-tight">
              <span>{counts.accuracy}</span>
              <span className="text-accent">%</span>
            </div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-muted">
              Verification Accuracy
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
