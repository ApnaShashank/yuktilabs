"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { User, Gear, SignOut, Shield, CaretDown, Trophy } from "@phosphor-icons/react";
import { logoutUser } from "@/app/actions/auth";

interface HeaderUserMenuProps {
  name: string;
  email: string;
  xp: number;
  avatar: string;
  isAdmin: boolean;
  logoutAction?: () => Promise<void>;
}

export default function HeaderUserMenu({
  name,
  email,
  xp,
  avatar,
  isAdmin,
  logoutAction,
}: HeaderUserMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-surface border border-transparent hover:border-border-dark transition-all duration-200 focus:outline-none cursor-pointer"
      >
        <img
          src={avatar}
          alt={name}
          className="w-8 h-8 rounded-lg object-cover border border-border-dark shrink-0"
        />
        <CaretDown size={12} className={`text-muted transition-transform ${open ? "rotate-180" : "rotate-0"}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white border border-border-dark rounded-2xl p-4 shadow-xl z-50 animate-in fade-in slide-in-from-top-1 duration-200">
          
          {/* User Details Profile overview */}
          <div className="pb-3 border-b border-border-dark flex items-center gap-3">
            <img src={avatar} alt={name} className="w-10 h-10 rounded-lg object-cover" />
            <div className="min-w-0">
              <h4 className="text-xs font-bold text-neutral-900 truncate">{name}</h4>
              <p className="text-[10px] text-muted truncate">{email}</p>
              <div className="flex items-center gap-1 text-[9px] font-mono font-bold text-accent mt-0.5">
                <Trophy size={10} />
                <span>{xp} XP</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="py-2.5 space-y-1">
            <Link
              href="/dashboard/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-muted hover:text-neutral-900 hover:bg-surface transition-colors"
            >
              <User size={16} />
              <span>My Profile</span>
            </Link>

            <Link
              href="/dashboard/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-muted hover:text-neutral-900 hover:bg-surface transition-colors"
            >
              <Gear size={16} />
              <span>Settings</span>
            </Link>

            {isAdmin && (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-purple-600 hover:bg-purple-50 transition-colors"
              >
                <Shield size={16} />
                <span>Admin Console</span>
              </Link>
            )}
          </div>

          {/* Logout Action */}
          <div className="pt-2 border-t border-border-dark">
            <button
              type="button"
              onClick={async () => {
                setOpen(false);
                await logoutUser();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-danger hover:bg-danger/5 transition-colors text-left cursor-pointer"
            >
              <SignOut size={16} />
              <span>Log Out</span>
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
