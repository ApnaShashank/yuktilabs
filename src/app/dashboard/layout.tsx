import React from "react";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";
import {
  SquaresFour,
  Exam,
  Certificate,
  Trophy,
  Crown,
  Flame,
  ShieldCheck,
  MagnifyingGlass,
} from "@phosphor-icons/react/dist/ssr";
import { logoutUser } from "@/app/actions/auth";
import HeaderUserMenu from "@/components/HeaderUserMenu";
import DashboardNav from "@/components/DashboardNav";
import MobileBottomNav from "@/components/MobileBottomNav";
import NotificationCenter from "@/components/NotificationCenter";
import { getProfileCompletionAction } from "@/app/actions/user";
import ProfileCompletionToast from "@/components/ProfileCompletionToast";
import Link from "next/link";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  let dbUser = null;
  let profileCompletion = 0;
  try {
    const { db } = await connectToDatabase();
    dbUser = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });
    profileCompletion = await getProfileCompletionAction();
  } catch (e) {
    // Fail-soft — layout still renders
  }

  const name = dbUser?.name || "Candidate";
  const email = dbUser?.email || "";
  const xp = dbUser?.profile?.xp || 0;
  const streak = dbUser?.profile?.streak || 0;
  const avatar = dbUser?.profile?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;
  const isAdmin = dbUser?.role === "admin";

  async function handleLogout() {
    "use server";
    await logoutUser();
  }

  const menuItems = [
    { label: "Dashboard", href: "/dashboard", icon: <SquaresFour size={20} /> },
    { label: "Assessments", href: "/dashboard/assessments", icon: <Exam size={20} /> },
    { label: "Certificates", href: "/dashboard/certificates", icon: <Certificate size={20} /> },
    { label: "Leaderboard", href: "/dashboard/leaderboard", icon: <Trophy size={20} /> },
    { label: "Achievements", href: "/dashboard/achievements", icon: <Crown size={20} /> },
  ];

  if (isAdmin) {
    menuItems.push({ label: "Admin Panel", href: "/admin", icon: <ShieldCheck size={20} /> });
  }

  const navItems = menuItems.map(({ label, href }) => ({ label, href }));

  return (
    <div className="min-h-screen bg-dark flex flex-col text-neutral-900">

      {/* Top Navbar */}
      <header className="sticky top-0 z-40 h-20 bg-card/85 backdrop-blur-md border-b border-border-dark px-4 sm:px-6 lg:px-8 flex items-center justify-between md:grid md:grid-cols-3">

        {/* Brand Logo (Column 1 - Left) */}
        <div className="flex justify-start items-center shrink-0">
          <Link href="/" className="relative flex items-center h-12 w-32 overflow-hidden">
            <img
              src="/full-logo.png"
              alt="YuktiLabs Logo"
              className="absolute left-0 top-1/2 -translate-y-1/2 scale-[1.2] w-full object-contain"
              loading="eager"
            />
          </Link>
        </div>

        {/* Desktop Navigation — Client Component for active state (Column 2 - Center) */}
        <DashboardNav items={navItems} />

        {/* Right Stats & Profile (Column 3 - Right) */}
        <div className="flex items-center justify-end gap-3">

          {/* Header Search Box */}
          <form action="/dashboard/search" method="GET" className="relative items-center hidden lg:flex">
            <input
              type="text"
              name="q"
              placeholder="Search evaluations..."
              className="w-36 xl:w-44 pl-8 pr-3 py-1.5 text-xs rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent transition-all font-medium animate-in fade-in"
            />
            <MagnifyingGlass size={12} className="absolute left-2.5 text-muted" />
          </form>

          {/* Streak Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border-dark text-xs font-bold text-neutral-900">
            <Flame size={16} className="text-orange-500 fill-orange-500 animate-pulse" />
            <span>{streak} Days</span>
          </div>

          {/* XP Badge */}
          <div className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-border-dark text-xs font-bold text-neutral-900">
            <Trophy size={16} className="text-accent" />
            <span>{xp} XP</span>
          </div>

          {/* Live Notification Bell alerts center */}
          <NotificationCenter />

          {/* User Profile Dropdown */}
          <HeaderUserMenu
            name={name}
            email={email}
            xp={xp}
            avatar={avatar}
            isAdmin={isAdmin}
            logoutAction={handleLogout}
          />
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 overflow-y-auto">
        
        {/* Profile completion warning bottom toast */}
        <ProfileCompletionToast completionPercent={profileCompletion} />

        {children}
      </main>

      {/* Mobile Bottom Navigation — Client Component for active state */}
      <MobileBottomNav items={menuItems} />

    </div>
  );
}
