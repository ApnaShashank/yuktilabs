import React from "react";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { redirect } from "next/navigation";
import { ObjectId } from "mongodb";
import { Crown, Trophy, SealCheck, Star, Flame, Lock } from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Achievements — YuktiLabs",
  description: "Earn XP, unlock badges, and track your milestones on YuktiLabs.",
};

interface Badge {
  id: string;
  title: string;
  description: string;
  requirement: string;
  icon: React.ReactNode;
  checkUnlocked: (stats: { xp: number; streak: number; certCount: number; passedSlugs: string[] }) => boolean;
}

const BADGES: Badge[] = [
  {
    id: "first-cert",
    title: "First Step",
    description: "Successfully passed your first proctored evaluation.",
    requirement: "1 Certificate",
    icon: <SealCheck size={28} />,
    checkUnlocked: ({ certCount }) => certCount >= 1,
  },
  {
    id: "ten-certs",
    title: "Master Scholar",
    description: "Demonstrated broad versatility across multiple tech stacks.",
    requirement: "10 Certificates",
    icon: <Crown size={28} />,
    checkUnlocked: ({ certCount }) => certCount >= 10,
  },
  {
    id: "xp-100",
    title: "Rising Challenger",
    description: "Earned enough XP points to level up.",
    requirement: "100 XP",
    icon: <Trophy size={28} />,
    checkUnlocked: ({ xp }) => xp >= 100,
  },
  {
    id: "xp-1000",
    title: "Platform Veteran",
    description: "Unlocked Elite level status on YuktiLabs.",
    requirement: "1000 XP",
    icon: <Trophy size={28} />,
    checkUnlocked: ({ xp }) => xp >= 1000,
  },
  {
    id: "streak-7",
    title: "Weekly Consistency",
    description: "Maintained a continuous daily evaluation activity streak.",
    requirement: "7 Days Streak",
    icon: <Flame size={28} className="fill-orange-500 text-orange-500" />,
    checkUnlocked: ({ streak }) => streak >= 7,
  },
  {
    id: "streak-30",
    title: "Unstoppable",
    description: "Exhibited monthly commitment to proctored test arenas.",
    requirement: "30 Days Streak",
    icon: <Flame size={28} className="fill-orange-500 text-orange-500 animate-pulse" />,
    checkUnlocked: ({ streak }) => streak >= 30,
  },
  {
    id: "ai-master",
    title: "AI Specialist",
    description: "Demonstrated capabilities in deep networks and model scaling.",
    requirement: "Pass AI & ML Assessment",
    icon: <Star size={28} />,
    checkUnlocked: ({ passedSlugs }) => passedSlugs.includes("ai-ml"),
  },
  {
    id: "py-expert",
    title: "Python Maestro",
    description: "Validates memory allocation, threads, and async systems.",
    requirement: "Pass Python System Assessment",
    icon: <Star size={28} />,
    checkUnlocked: ({ passedSlugs }) => passedSlugs.includes("py-systems"),
  },
];

export default async function AchievementsPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { db } = await connectToDatabase();

  const dbUser = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });
  if (!dbUser) return null;

  const certificates = await db
    .collection("certificates")
    .find({ userId: session.userId })
    .toArray();

  const userStats = {
    xp: dbUser.profile?.xp || 0,
    streak: dbUser.profile?.streak || 0,
    certCount: certificates.length,
    passedSlugs: certificates.map((c) => c.assessmentSlug),
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="font-heading font-extrabold text-3xl text-neutral-900 uppercase">
          Achievements & Badges
        </h2>
        <p className="text-sm text-muted">
          Earn XP points and complete proctored evaluation milestones to unlock platform trophies.
        </p>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {BADGES.map((badge) => {
          const isUnlocked = badge.checkUnlocked(userStats);
          return (
            <div
              key={badge.id}
              className={`bg-card border rounded-3xl p-6 flex flex-col justify-between h-56 transition-all relative ${
                isUnlocked
                  ? "border-accent/40 shadow-glow-sm"
                  : "border-border-dark opacity-60"
              }`}
            >
              <div className="space-y-3">
                {/* Icon wrapper */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 ${
                    isUnlocked
                      ? "bg-accent/10 border-accent/25 text-accent"
                      : "bg-surface border-border-dark text-muted"
                  }`}
                >
                  {isUnlocked ? badge.icon : <Lock size={20} />}
                </div>

                <div className="space-y-1">
                  <h4 className="font-heading font-extrabold text-base text-neutral-900 uppercase">
                    {badge.title}
                  </h4>
                  <p className="text-[11px] text-muted leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              </div>

              {/* Requirement footer */}
              <div className="pt-3 border-t border-border-dark/65 flex items-center justify-between text-[10px] font-mono font-bold uppercase">
                <span className="text-muted">Target:</span>
                <span className={isUnlocked ? "text-accent" : "text-muted"}>
                  {badge.requirement}
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
