"use client";

import React, { useState } from "react";
import { CaretLeft, CaretRight, Star } from "@phosphor-icons/react";

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initial: string;
  certificate: string;
}

const TESTIMONIAL_DATA: TestimonialItem[] = [
  {
    quote: "YuktiLabs' ML proctored assessment helped me validate my deep learning and neural network skills. I earned my Senior AI & ML Architect certificate in just 30 minutes.",
    name: "BINIT KUMAR JHA",
    role: "ML Engineer, Cognizant",
    initial: "BJ",
    certificate: "AI & ML Specialist",
  },
  {
    quote: "The Frontend assessment tested real React Concurrent rendering and Fiber reconciliation principles. It is the most thorough frontend skill evaluation I have ever taken.",
    name: "SARAH JENKINS",
    role: "Senior Frontend Developer, Vercel",
    initial: "SJ",
    certificate: "Senior Frontend React Developer",
  },
  {
    quote: "YuktiLabs bypassed weeks of mandatory training video watching. I directly completed the timed proctored exam and had my Python Systems certificate on my resume the same day.",
    name: "DAVID ROSS",
    role: "Senior Systems Engineer, Stripe",
    initial: "DR",
    certificate: "Advanced Python Systems Engineer",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(1);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIAL_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIAL_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 bg-dark relative border-t border-border-dark overflow-hidden">
      
      {/* Giant Faint Background Watermark (YUKTILABS) - updated to visible faint dark on light theme */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="font-heading font-extrabold text-[12rem] sm:text-[18rem] md:text-[24rem] text-neutral-900/3 tracking-widest leading-none uppercase">
          YUKTILABS
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header Block */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center px-4 py-1 rounded-full bg-surface border border-border-bright text-xs font-semibold text-accent">
            See what others say
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-neutral-900 tracking-tight uppercase">
            Hear from our students
          </h2>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            We help developers demonstrate their skills and earn career-defining certificates in AI, ML, Frontend Dev, and Python.
          </p>
        </div>

        {/* Carousel Slider Cards Layout */}
        <div className="relative flex justify-center items-center py-6 min-h-80">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center w-full max-w-6xl">
            {TESTIMONIAL_DATA.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={idx}
                  className={`bg-card rounded-3xl p-8 border transition-all duration-500 flex flex-col justify-between h-full space-y-6 ${
                    isActive
                      ? "border-accent scale-100 shadow-glow-sm opacity-100 z-10"
                      : "border-border-dark opacity-50 scale-95 hover:opacity-80"
                  }`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {/* Quote content */}
                  <div className="space-y-4 text-left">
                    <div className="flex text-accent gap-1 text-xs">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} weight="fill" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base text-neutral-900 leading-relaxed font-medium">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Profile info row */}
                  <div className="flex items-center gap-4 pt-6 border-t border-border-dark">
                    <div className="w-12 h-12 rounded-full bg-surface border border-border-bright flex items-center justify-center text-accent font-extrabold font-heading text-sm">
                      {item.initial}
                    </div>
                    <div className="text-left">
                      <h4 className="text-sm font-heading font-bold text-neutral-900 tracking-tight">
                        {item.name}
                      </h4>
                      <p className="text-xs text-muted">
                        {item.role}
                      </p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded bg-accent/10 text-accent font-mono text-[9px] font-bold">
                        {item.certificate}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Navigation Chevron Buttons */}
        <div className="flex items-center justify-center gap-4 pt-4">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-border-bright bg-surface hover:border-accent hover:text-accent flex items-center justify-center text-neutral-900 transition-all"
            aria-label="Previous testimonial"
          >
            <CaretLeft size={20} weight="bold" />
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-border-bright bg-surface hover:border-accent hover:text-accent flex items-center justify-center text-neutral-900 transition-all"
            aria-label="Next testimonial"
          >
            <CaretRight size={20} weight="bold" />
          </button>
        </div>

      </div>
    </section>
  );
}
