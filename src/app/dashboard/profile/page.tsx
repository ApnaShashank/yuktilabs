import React from "react";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { redirect } from "next/navigation";
import { ObjectId } from "mongodb";
import {
  User,
  Envelope,
  Trophy,
  Flame,
  Clock,
  CheckCircle,
  XCircle,
  FileText,
  Star,
} from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Profile — YuktiLabs",
  description: "View your skills profile, evaluation history, and earned credentials.",
};

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { db } = await connectToDatabase();
  const dbUser = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });
  if (!dbUser) return null;

  const attempts = await db
    .collection("attempts")
    .find({ userId: session.userId })
    .sort({ startedAt: -1 })
    .toArray();

  const name = dbUser.name || "Candidate";
  const email = dbUser.email || "";
  const xp = dbUser.profile?.xp || 0;
  const streak = dbUser.profile?.streak || 0;
  const bio = dbUser.profile?.bio || "Skill assessment candidate at YuktiLabs.";
  const avatar = dbUser.profile?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;

  // XP-based Level calculation
  const level = xp < 100 ? 1 : xp < 500 ? 2 : xp < 1000 ? 3 : xp < 2500 ? 4 : xp < 5000 ? 5 : 6;
  const levelLabel = ["Novice", "Explorer", "Challenger", "Expert", "Master", "Elite"][level - 1];
  const nextLevelXp = [100, 500, 1000, 2500, 5000, Infinity][level - 1];
  const levelProgress = nextLevelXp === Infinity ? 100 : Math.min(100, Math.round((xp / nextLevelXp) * 100));

  // Rank
  const { db: db2 } = await connectToDatabase();
  const higherXpUsers = await db2.collection("users").countDocuments({ "profile.xp": { $gt: xp } });
  const totalUsers = await db2.collection("users").countDocuments();
  const rank = higherXpUsers + 1;

  // Passed assessments
  const certificates = await db.collection("certificates").find({ userId: session.userId }).toArray();
  const certCount = certificates.length;
  const passedSlugs = [...new Set(certificates.map((c: any) => c.assessmentSlug))];

  const SKILL_LABELS: Record<string, string> = {
    "html-css": "HTML & CSS",
    "js-dev": "JavaScript",
    "py-systems": "Python Systems",
    "ai-ml": "AI & Machine Learning",
    "cyber-sec": "Cyber Security",
    "k8s-cloud": "Kubernetes",
    "git-ops": "Git & Version Control",
    "docker-core": "Docker",
    "frontend-path": "Frontend Development",
    "backend-path": "Backend Development",
    "ui-ux-path": "UI/UX Design",
    "mobile-dev": "Mobile Development",
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="font-heading font-extrabold text-3xl text-neutral-900 uppercase">
          Your Profile
        </h2>
        <p className="text-sm text-muted">
          Manage your identity, track your metrics, and view evaluation history.
        </p>
      </div>

      {/* Profile Overview Card */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-6">
        <img
          src={avatar}
          alt={name}
          className="w-24 h-24 rounded-3xl border border-border-dark object-cover shrink-0"
          loading="lazy"
        />
        <div className="flex-1 space-y-3 min-w-0">
          <div className="space-y-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-heading font-extrabold text-2xl text-neutral-900 uppercase">
                {name}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-accent/10 border border-accent/25 text-accent text-[10px] font-mono font-bold uppercase tracking-wide">
                Level {level} — {levelLabel}
              </span>
            </div>
            <p className="text-xs text-muted leading-relaxed max-w-md">{bio}</p>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted font-medium flex-wrap">
            <span className="flex items-center gap-1">
              <Envelope size={14} /> {email}
            </span>
            <span className="flex items-center gap-1 text-muted">
              Global Rank: <span className="font-bold text-neutral-900 ml-1">#{rank}</span>
              <span className="text-muted">/ {totalUsers}</span>
            </span>
          </div>

          {/* Level progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-mono font-bold uppercase text-muted">
              <span>{xp} XP</span>
              <span>{nextLevelXp === Infinity ? "Max Level" : `${nextLevelXp} XP for Level ${level + 1}`}</span>
            </div>
            <div className="h-1.5 bg-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-700"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stats Indicators */}
        <div className="grid grid-cols-3 gap-3 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-border-dark shrink-0">
          <div className="bg-surface border border-border-dark rounded-2xl p-4 text-center">
            <Trophy size={20} className="text-accent mx-auto mb-1" />
            <span className="text-[9px] font-mono font-bold uppercase text-muted">XP Points</span>
            <h5 className="font-bold text-sm text-neutral-900 mt-0.5">{xp}</h5>
          </div>

          <div className="bg-surface border border-border-dark rounded-2xl p-4 text-center">
            <Flame size={20} className="text-orange-500 fill-orange-500 mx-auto mb-1" />
            <span className="text-[9px] font-mono font-bold uppercase text-muted">Streak</span>
            <h5 className="font-bold text-sm text-neutral-900 mt-0.5">{streak}d</h5>
          </div>

          <div className="bg-surface border border-border-dark rounded-2xl p-4 text-center">
            <Star size={20} className="text-accent mx-auto mb-1" />
            <span className="text-[9px] font-mono font-bold uppercase text-muted">Certs</span>
            <h5 className="font-bold text-sm text-neutral-900 mt-0.5">{certCount}</h5>
          </div>
        </div>
      </div>

      {/* Verified Skills Tags */}
      {passedSlugs.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-heading font-extrabold text-xl text-neutral-900 uppercase tracking-tight">
            Verified Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {passedSlugs.map((slug) => (
              <span
                key={slug}
                className="px-3.5 py-1.5 rounded-full bg-success/10 border border-success/25 text-success text-xs font-semibold flex items-center gap-1.5"
              >
                <CheckCircle size={14} weight="fill" />
                {SKILL_LABELS[slug] || slug}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Assessment History List */}
      <div className="space-y-4">
        <h3 className="font-heading font-extrabold text-xl text-neutral-900 uppercase tracking-tight">
          Assessment History
        </h3>

        {attempts.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border-dark rounded-3xl">
            <FileText size={32} className="text-muted mx-auto mb-3" />
            <h5 className="font-heading font-bold text-sm text-neutral-900 uppercase">No History Found</h5>
            <p className="text-xs text-muted mt-1">Pass assessments to create evaluation credentials.</p>
          </div>
        ) : (
          <div className="bg-card border border-border-dark rounded-3xl overflow-hidden divide-y divide-border-dark">
            {attempts.map((attempt) => {
              const startStr = new Date(attempt.startedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });
              return (
                <div
                  key={attempt._id.toString()}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm"
                >
                  <div className="space-y-1">
                    <h4 className="font-heading font-extrabold text-neutral-900 uppercase">
                      {attempt.assessmentTitle}
                    </h4>
                    <div className="flex items-center gap-2 text-[10px] font-mono text-muted uppercase">
                      <Clock size={12} /> {startStr}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[9px] font-mono font-bold uppercase text-muted">Score achieved</span>
                      <p className="font-heading font-extrabold text-neutral-900 mt-0.5">
                        {attempt.score}%
                      </p>
                    </div>

                    <div className="shrink-0">
                      {attempt.passed ? (
                        <div className="px-3 py-1 rounded-full bg-success/10 border border-success/20 text-success text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                          <CheckCircle size={12} weight="fill" /> Passed
                        </div>
                      ) : (
                        <div className="px-3 py-1 rounded-full bg-danger/10 border border-danger/20 text-danger text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                          <XCircle size={12} weight="fill" /> Failed
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
