import React from "react";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { redirect } from "next/navigation";
import { ObjectId } from "mongodb";
import { Trophy, Star, ShieldCheck, User } from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Leaderboard — YuktiLabs",
  description: "Global XP rankings of the top engineers and developers on YuktiLabs.",
};

export default async function LeaderboardPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { db } = await connectToDatabase();
  
  // Query top 20 users by XP
  const topUsers = await db
    .collection("users")
    .find({})
    .sort({ "profile.xp": -1 })
    .limit(20)
    .toArray();

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="font-heading font-extrabold text-3xl text-neutral-900 uppercase">
          Arena Leaderboard
        </h2>
        <p className="text-sm text-muted">
          Global rankings of the top engineers and developers on YuktiLabs based on earned XP.
        </p>
      </div>

      {/* Leaderboard Table Card */}
      <div className="bg-card border border-border-dark rounded-3xl overflow-hidden shadow-xl">
        
        {/* Table Header row */}
        <div className="bg-surface border-b border-border-dark px-6 py-4 grid grid-cols-12 text-xs font-mono font-bold uppercase text-muted">
          <div className="col-span-2 text-left">Rank</div>
          <div className="col-span-6 text-left">Candidate</div>
          <div className="col-span-2 text-right">Streak</div>
          <div className="col-span-2 text-right">Total XP</div>
        </div>

        {/* User Rows */}
        <div className="divide-y divide-border-dark">
          {topUsers.map((user, index) => {
            const isSelf = user._id.toString() === session.userId;
            const rank = index + 1;
            const name = user.name || "Candidate";
            const streak = user.profile?.streak || 0;
            const xp = user.profile?.xp || 0;
            const avatar = user.profile?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${name}`;

            return (
              <div
                key={user._id.toString()}
                className={`px-6 py-4 grid grid-cols-12 items-center text-sm transition-colors ${
                  isSelf ? "bg-accent/5 font-semibold" : "hover:bg-surface"
                }`}
              >
                {/* Rank */}
                <div className="col-span-2 flex items-center gap-1.5 text-left font-mono font-bold">
                  {rank <= 3 ? (
                    <Trophy
                      size={18}
                      className={
                        rank === 1
                          ? "text-yellow-500 fill-yellow-500"
                          : rank === 2
                          ? "text-neutral-400 fill-neutral-400"
                          : "text-amber-600 fill-amber-600"
                      }
                    />
                  ) : null}
                  <span>{rank.toString().padStart(2, "0")}</span>
                </div>

                {/* User Info */}
                <div className="col-span-6 flex items-center gap-3 text-left min-w-0">
                  <img
                    src={avatar}
                    alt={name}
                    className="w-8 h-8 rounded-lg object-cover border border-border-dark shrink-0"
                  />
                  <div className="min-w-0">
                    <h5 className="font-bold text-neutral-900 truncate flex items-center gap-1.5">
                      <span>{name}</span>
                      {isSelf && (
                        <span className="px-1.5 py-0.5 rounded bg-accent/15 text-accent text-[8px] font-mono font-bold uppercase">
                          You
                        </span>
                      )}
                    </h5>
                  </div>
                </div>

                {/* Streak */}
                <div className="col-span-2 text-right font-mono text-xs font-bold text-neutral-800">
                  {streak} Days
                </div>

                {/* XP */}
                <div className="col-span-2 text-right font-mono text-xs font-bold text-accent">
                  {xp} XP
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {topUsers.length === 0 && (
          <div className="py-20 text-center space-y-3">
            <Trophy size={40} className="text-muted mx-auto" />
            <h4 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
              No Competitors Yet
            </h4>
            <p className="text-xs text-muted">
              Be the first to earn XP by completing a skill assessment.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}
