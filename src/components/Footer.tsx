"use client";

import React, { useState } from "react";
import { GithubLogo, TwitterLogo, LinkedinLogo } from "@phosphor-icons/react";

interface FooterProps {
  onOpenVerifyModalWithId: (id: string) => void;
}

export default function Footer({ onOpenVerifyModalWithId }: FooterProps) {
  const [searchId, setSearchId] = useState("");

  const handleQuickCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) {
      onOpenVerifyModalWithId(searchId.trim());
    }
  };

  return (
    <footer className="bg-surface border-t border-border-dark py-16 text-muted text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <a href="#" className="relative flex items-center h-16 w-36 overflow-hidden">
              <img
                src="/full-logo.png"
                alt="YuktiLabs Logo"
                className="absolute left-0 top-1/2 -translate-y-1/2 scale-[1.2] w-full object-contain"
              />
            </a>
            <p className="text-xs text-muted leading-relaxed">
              The premier online skill assessment & cryptographic certification platform for modern software engineers.
            </p>
          </div>

          {/* Col 2: Categories */}
          <div className="space-y-3">
            <h4 className="font-bold text-neutral-900 uppercase tracking-wider text-xs">Assessments</h4>
            <ul className="space-y-2">
              <li><a href="#assessments" className="hover:text-neutral-900 transition-colors">Artificial Intelligence</a></li>
              <li><a href="#assessments" className="hover:text-neutral-900 transition-colors">Machine Learning</a></li>
              <li><a href="#assessments" className="hover:text-neutral-900 transition-colors">Python Architecture</a></li>
              <li><a href="#assessments" className="hover:text-neutral-900 transition-colors">React & Frontend</a></li>
              <li><a href="#assessments" className="hover:text-neutral-900 transition-colors">Cybersecurity SecOps</a></li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="space-y-3">
            <h4 className="font-bold text-neutral-900 uppercase tracking-wider text-xs">Resources</h4>
            <ul className="space-y-2">
              <li><a href="#demo" className="hover:text-neutral-900 transition-colors">Evaluation Method</a></li>
              <li><a href="#certificates" className="hover:text-neutral-900 transition-colors">Cryptographic Verification</a></li>
              <li><a href="#leaderboard" className="hover:text-neutral-900 transition-colors">Global Leaderboard</a></li>
              <li><a href="#faq" className="hover:text-neutral-900 transition-colors">FAQ & Support</a></li>
              <li>
                <button
                  onClick={() => onOpenVerifyModalWithId("YUKTI-2026-8942-X")}
                  className="text-accent hover:underline text-left"
                >
                  Verify Certificate ID
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Lookup Form */}
          <div className="space-y-3">
            <h4 className="font-bold text-neutral-900 uppercase tracking-wider text-xs">Quick Verification</h4>
            <p className="text-[11px] text-muted">Enter any certificate serial ID to check authenticity:</p>
            <form onSubmit={handleQuickCheck} className="flex gap-2">
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="YUKTI-2026-..."
                className="w-full px-3 py-2 rounded-xl bg-dark border border-border-dark text-neutral-900 text-xs font-mono focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover"
              >
                Check
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 YuktiLabs. All rights reserved. Built with precision software craftsmanship.</p>
          <div className="flex items-center space-x-6 text-sm text-muted">
            <a href="#" className="hover:text-neutral-900"><GithubLogo size={20} /></a>
            <a href="#" className="hover:text-neutral-900"><TwitterLogo size={20} /></a>
            <a href="#" className="hover:text-neutral-900"><LinkedinLogo size={20} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
