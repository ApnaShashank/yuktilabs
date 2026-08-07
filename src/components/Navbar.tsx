"use client";

import React, { useState } from "react";
import { List, X, Flame, Trophy, MagnifyingGlass, CaretDown, User, Certificate, ChartBar } from "@phosphor-icons/react";
import Link from "next/link";

interface NavbarProps {
  onOpenVerifyModal: () => void;
  onOpenVerifyModalWithId: (id: string) => void;
  isLoggedIn?: boolean;
}

export default function Navbar({
  onOpenVerifyModal,
  onOpenVerifyModalWithId,
  isLoggedIn,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchVal.trim()) {
      onOpenVerifyModalWithId(searchVal.trim());
    }
  };

  const handleDropdownClick = (id: string) => {
    setDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 transition-all duration-300 bg-dark/85 backdrop-blur-md border-b border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <a href="#" className="relative flex items-center h-20 w-40 overflow-hidden group">
            <img
              src="/full-logo.png"
              alt="YuktiLabs Logo"
              className="absolute left-0 top-1/2 -translate-y-1/2 scale-[1.2] w-full object-contain group-hover:scale-[1.25] transition-transform duration-300"
            />
          </a>

          {/* Certificates Dropdown & Stats */}
          <div className="hidden md:flex items-center space-x-6">
            
            {/* Certificates Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-bold text-neutral-900 hover:text-accent transition-colors focus:outline-none"
              >
                <span>Certificates</span>
                <CaretDown size={14} className={`transition-transform ${dropdownOpen ? "rotate-180" : "rotate-0"}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white border border-border-dark rounded-2xl p-4 shadow-xl z-50 grid grid-cols-2 gap-4 animate-in fade-in duration-200">
                  <div className="space-y-2">
                    <h5 className="text-[10px] font-mono font-bold text-muted uppercase">Languages</h5>
                    <ul className="space-y-1.5 text-xs text-neutral-700">
                      <li><button onClick={() => handleDropdownClick("assessments")} className="hover:text-accent font-medium text-left">HTML & CSS</button></li>
                      <li><button onClick={() => handleDropdownClick("assessments")} className="hover:text-accent font-medium text-left">JavaScript</button></li>
                      <li><button onClick={() => handleDropdownClick("assessments")} className="hover:text-accent font-medium text-left">Python</button></li>
                      <li><button onClick={() => handleDropdownClick("assessments")} className="hover:text-accent font-medium text-left">AI & ML</button></li>
                      <li><button onClick={() => handleDropdownClick("assessments")} className="hover:text-accent font-medium text-left">Cyber Security</button></li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h5 className="text-[10px] font-mono font-bold text-muted uppercase">Developers</h5>
                    <ul className="space-y-1.5 text-xs text-neutral-700">
                      <li><button onClick={() => handleDropdownClick("assessments")} className="hover:text-accent font-medium text-left">Frontend Dev</button></li>
                      <li><button onClick={() => handleDropdownClick("assessments")} className="hover:text-accent font-medium text-left">Backend Dev</button></li>
                      <li><button onClick={() => handleDropdownClick("assessments")} className="hover:text-accent font-medium text-left">UI/UX Design</button></li>
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Streak & XP Stats (Points tracker removed) */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-dark text-xs font-bold text-neutral-900">
                <Flame size={14} className="text-orange-500 fill-orange-500" />
                <span>12 Days</span>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-border-dark text-xs font-bold text-neutral-900">
                <Trophy size={14} className="text-muted" />
                <span>250 XP</span>
              </div>
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="hidden md:flex items-center space-x-3">
            
            {/* Header Search Box */}
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder="Search Certificate..."
                className="w-44 lg:w-56 pl-9 pr-4 py-2 text-xs rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent transition-all"
              />
              <MagnifyingGlass size={14} className="absolute left-3 text-muted" />
            </form>

            {isLoggedIn ? (
              <Link
                href="/dashboard"
                className="px-6 py-2.5 rounded-xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-all duration-300"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/login"
                className="px-6 py-2.5 rounded-xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-all duration-300"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="md:hidden flex items-center">
            {/* CSS styles for custom hamburger animation */}
            <style dangerouslySetInnerHTML={{ __html: `
              .nav-hamburger {
                cursor: pointer;
                display: block;
              }

              .nav-hamburger input {
                display: none;
              }

              .nav-hamburger svg {
                height: 2.2em;
                width: 2.2em;
                display: block;
                transition: transform 600ms cubic-bezier(0.4, 0, 0.2, 1);
              }

              .nav-line {
                fill: none;
                stroke: #111827; /* Neutral-900 color to match navbar theme */
                stroke-linecap: round;
                stroke-linejoin: round;
                stroke-width: 3;
                transition: stroke-dasharray 600ms cubic-bezier(0.4, 0, 0.2, 1),
                            stroke-dashoffset 600ms cubic-bezier(0.4, 0, 0.2, 1);
              }

              .nav-line-top-bottom {
                stroke-dasharray: 12 63;
              }

              .nav-hamburger input:checked + svg {
                transform: rotate(-45deg);
              }

              .nav-hamburger input:checked + svg .nav-line-top-bottom {
                stroke-dasharray: 20 300;
                stroke-dashoffset: -32.42;
              }
            ` }} />

            <label className="nav-hamburger" aria-label="Toggle Navigation Menu">
              <input
                type="checkbox"
                checked={mobileMenuOpen}
                onChange={() => setMobileMenuOpen(!mobileMenuOpen)}
              />
              <svg viewBox="0 0 32 32">
                <path
                  className="nav-line nav-line-top-bottom"
                  d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
                ></path>
                <path className="nav-line" d="M7 16 27 16"></path>
              </svg>
            </label>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 md:hidden bg-card border-b border-border-dark px-4 py-6 space-y-4 animate-in slide-in-from-top duration-250 shadow-xl z-50">
          <div className="flex flex-col space-y-2">
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard/certificates"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-800 font-bold text-sm hover:text-accent hover:border-accent/40 transition-all"
                >
                  <Certificate size={18} className="text-accent" />
                  <span>Certificates</span>
                </Link>

                <Link
                  href="/dashboard/leaderboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-800 font-bold text-sm hover:text-accent hover:border-accent/40 transition-all"
                >
                  <Trophy size={18} className="text-accent" />
                  <span>Leaderboard</span>
                </Link>

                <Link
                  href="/dashboard/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-800 font-bold text-sm hover:text-accent hover:border-accent/40 transition-all"
                >
                  <User size={18} className="text-accent" />
                  <span>Profile</span>
                </Link>

                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-800 font-bold text-sm hover:text-accent hover:border-accent/40 transition-all"
                >
                  <ChartBar size={18} className="text-accent" />
                  <span>Dashboard Overview</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/verify"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-800 font-bold text-sm hover:text-accent hover:border-accent/40 transition-all"
                >
                  <Certificate size={18} className="text-accent" />
                  <span>Verify Certificate</span>
                </Link>
                
                <div className="pt-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-all text-center block uppercase tracking-wider"
                  >
                    Login to Account
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
