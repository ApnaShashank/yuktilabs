"use client";

import React, { useState } from "react";
import { List, X, Flame, Trophy, MagnifyingGlass, CaretDown } from "@phosphor-icons/react";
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
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-muted hover:text-neutral-900 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <List size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-border-dark px-4 pt-4 pb-6 space-y-4">
          
          {/* Mobile Streak & XP Stats */}
          <div className="flex items-center justify-around pb-3 border-b border-border-dark">
            <div className="flex items-center gap-1 text-xs font-bold">
              <Flame size={14} className="text-orange-500 fill-orange-500" />
              <span>12 Days</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold">
              <Trophy size={14} className="text-muted" />
              <span>250 XP</span>
            </div>
          </div>

          {/* Mobile Search Box */}
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <input
              type="text"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Search Certificate..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-dark border border-border-dark text-neutral-900 focus:outline-none"
            />
            <MagnifyingGlass size={16} className="absolute left-3.5 text-muted" />
          </form>

          {/* Mobile dropdown representation */}
          <div className="space-y-2 pt-2">
            <h5 className="text-[10px] font-mono font-bold text-muted uppercase px-3">Certificates</h5>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium text-neutral-900 px-3">
              <button onClick={() => { setMobileMenuOpen(false); handleDropdownClick("assessments"); }} className="text-left py-1 hover:text-accent">Languages</button>
              <button onClick={() => { setMobileMenuOpen(false); handleDropdownClick("assessments"); }} className="text-left py-1 hover:text-accent">Developers</button>
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            {isLoggedIn ? (
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-all text-center block"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-all text-center block"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
