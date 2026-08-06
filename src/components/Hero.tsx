"use client";

import React, { useState } from "react";
import { ArrowRight, ShieldCheck, Check, QrCode, Timer } from "@phosphor-icons/react";

import Link from "next/link";

interface HeroProps {
  onOpenVerifyModal: () => void;
  isLoggedIn?: boolean;
}

export default function Hero({ onOpenVerifyModal, isLoggedIn }: HeroProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const rect = currentTarget.getBoundingClientRect();
    // Calculate translation coordinates between -15px and 15px
    const x = ((clientX - rect.left) / rect.width - 0.5) * 30;
    const y = ((clientY - rect.top) / rect.height - 0.5) * 30;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-20 pb-28 lg:pt-28 lg:pb-36 overflow-hidden bg-grid-pattern border-b border-border-dark"
    >
      {/* Background Interactive Ambient Gradient Mesh (behind the grid lines for faint organic depth) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Left Glow Blob */}
        <div
          className="absolute -bottom-20 -left-20 w-75 h-75 sm:w-125 sm:h-125 bg-linear-to-tr from-accent/15 via-red-500/10 to-transparent rounded-full blur-[90px] sm:blur-[120px] transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`,
          }}
        ></div>

        {/* Right Glow Blob */}
        <div
          className="absolute -bottom-20 -right-20 w-75 h-75 sm:w-125 sm:h-125 bg-linear-to-tl from-purple-500/15 via-red-500/10 to-transparent rounded-full blur-[90px] sm:blur-[120px] transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${-mousePos.x}px, ${-mousePos.y}px, 0)`,
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center justify-center text-center">
        
        {/* Main Headings */}
        <div className="space-y-4 max-w-4xl mb-6">
          <h1 className="font-heading font-extrabold text-[24px] xs:text-[28px] sm:text-6xl lg:text-7xl tracking-tight sm:tracking-normal leading-[1.12] text-neutral-900">
            <span className="block whitespace-nowrap">PROVE YOUR SKILLS.</span>
            <span className="block text-accent mt-2 whitespace-nowrap">
              NOT YOUR ATTENDANCE.
            </span>
          </h1>
          <p className="font-heading font-semibold text-sm sm:text-lg md:text-xl text-muted tracking-tight whitespace-nowrap sm:whitespace-normal">
            Show Your Skills & Earn Certificates That Matter.
          </p>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed mb-8">
          Skip endless 40-hour lecture videos. YuktiLabs lets engineers, developers, and AI specialists show their skills and earn certificates directly through proctored, timed assessments.
        </p>

        {/* CTAs */}
        <div className="flex justify-center w-full mb-12">
          {isLoggedIn ? (
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-accent text-white font-extrabold text-base hover:bg-accent-hover transition-all duration-300 hover:shadow-glow-md flex items-center justify-center gap-2 group text-center"
            >
              <span>Go to Dashboard</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          ) : (
            <a
              href="#assessments"
              className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-accent text-white font-extrabold text-base hover:bg-accent-hover transition-all duration-300 hover:shadow-glow-md flex items-center justify-center gap-2 group text-center"
            >
              <span>Get Started</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          )}
        </div>

        {/* Trust Indicators */}
        <div className="pt-8 border-t border-border-dark flex flex-row flex-nowrap items-center justify-center gap-3 sm:gap-12 text-[9px] sm:text-xs font-mono font-bold uppercase text-muted w-full max-w-3xl whitespace-nowrap">
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <Check size={12} weight="bold" />
            </div>
            <span>Instant Results</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <QrCode size={14} />
            </div>
            <span>QR Certificate Lookup</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <Timer size={14} />
            </div>
            <span>Timed Assessments</span>
          </div>
        </div>

      </div>
    </section>
  );
}
