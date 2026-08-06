import React from "react";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { ObjectId } from "mongodb";
import Link from "next/link";
import {
  Trophy,
  Flame,
  Certificate,
  Calendar,
  Clock,
  Sparkle,
  ArrowRight,
  ShieldCheck,
  User,
} from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Dashboard — YuktiLabs",
  description: "Your skill assessment overview, progress, streaks, and recommended evaluations.",
};

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) return null;

  const { db } = await connectToDatabase();

  // Load user profile details
  const dbUser = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });
  const name = dbUser?.name || "Candidate";
  const xp = dbUser?.profile?.xp || 0;
  const streak = dbUser?.profile?.streak || 0;
  
  // Load certificates list
  const userCerts = await db
    .collection("certificates")
    .find({ userId: session.userId })
    .toArray();

  // Load attempts list
  const attempts = await db
    .collection("attempts")
    .find({ userId: session.userId })
    .toArray();

  // Load overall rank (mocked or aggregated from DB)
  const totalUsers = await db.collection("users").countDocuments();
  const higherXpUsers = await db
    .collection("users")
    .countDocuments({ "profile.xp": { $gt: xp } });
  const rank = higherXpUsers + 1;

  // Recommendations: JavaScript, Advanced Python, Frontend Developer
  const recommendations = [
    {
      title: "JavaScript Developer",
      slug: "js-dev",
      difficulty: "Intermediate",
      duration: "25 Mins",
      questions: 25,
      description: "Prove deep knowledge of modern ES6+, async/await, closures, and promises.",
    },
    {
      title: "Advanced Python System",
      slug: "py-systems",
      difficulty: "Advanced",
      duration: "30 Mins",
      questions: 30,
      description: "Tests concurrency, memory optimization, decorators, and event loops.",
    },
    {
      title: "Frontend Developer Path",
      slug: "frontend-path",
      difficulty: "All Levels",
      duration: "40 Mins",
      questions: 40,
      description: "React Fiber reconciliation, hydration strategies, state patterns, and load speeds.",
    },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Welcome Banner */}
      <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent rounded-full blur-3xl"></div>
        </div>
        <div className="space-y-2 relative z-10">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 uppercase">
            Welcome back, {name}!
          </h2>
          <p className="text-sm text-muted max-w-lg">
            Ready to test your limits? Passing any official timed assessment grants you immediate cryptographic credentials.
          </p>
        </div>
        <div className="flex gap-4 shrink-0 relative z-10">
          <Link
            href="/dashboard/assessments"
            className="px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors shadow-glow-sm flex items-center gap-1.5"
          >
            <span>Start Test</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>
      </div>

      {/* Symmetrical Bento Grid Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Main Platform Stats */}
        <div className="md:col-span-2 bg-card rounded-3xl p-6 border border-border-dark flex flex-col justify-between hover:border-accent/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
                Overall Progress
              </h4>
              <p className="text-xs text-muted">A summary of your skill evaluations</p>
            </div>
            <Sparkle size={20} className="text-accent" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
            <div className="bg-surface rounded-2xl p-4 border border-border-dark text-center">
              <span className="text-[10px] font-mono font-bold uppercase text-muted">Certificates</span>
              <h5 className="font-heading font-extrabold text-2xl text-neutral-900 mt-1">
                {userCerts.length}
              </h5>
            </div>
            <div className="bg-surface rounded-2xl p-4 border border-border-dark text-center">
              <span className="text-[10px] font-mono font-bold uppercase text-muted">Attempts</span>
              <h5 className="font-heading font-extrabold text-2xl text-neutral-900 mt-1">
                {attempts.length}
              </h5>
            </div>
            <div className="bg-surface rounded-2xl p-4 border border-border-dark text-center">
              <span className="text-[10px] font-mono font-bold uppercase text-muted">XP Points</span>
              <h5 className="font-heading font-extrabold text-2xl text-neutral-900 mt-1">
                {xp}
              </h5>
            </div>
            <div className="bg-surface rounded-2xl p-4 border border-border-dark text-center">
              <span className="text-[10px] font-mono font-bold uppercase text-muted">Global Rank</span>
              <h5 className="font-heading font-extrabold text-2xl text-neutral-900 mt-1">
                #{rank} <span className="text-xs text-muted font-normal">/ {totalUsers}</span>
              </h5>
            </div>
          </div>

          <div className="text-xs text-muted pt-2 border-t border-border-dark flex justify-between items-center">
            <span>Pass threshold: 70% minimum score</span>
            <Link href="/dashboard/certificates" className="text-accent hover:underline font-bold">
              View Certificates &rarr;
            </Link>
          </div>
        </div>

        {/* Card 2: Streak Module */}
        <div className="bg-accent rounded-3xl p-6 flex flex-col justify-between text-white shadow-glow-sm">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-black/10 text-xs font-mono font-bold uppercase tracking-wider">
                Daily streak
              </span>
              <h4 className="font-heading font-extrabold text-3xl pt-3 tracking-tight">
                {streak} Days
              </h4>
              <p className="text-xs text-orange-100 font-medium">Keep passing exams to build a streak!</p>
            </div>
            <Flame size={44} className="text-white fill-white animate-bounce" />
          </div>
          <Link
            href="/dashboard/assessments"
            className="w-full text-center py-3 rounded-2xl bg-white text-accent text-xs font-extrabold hover:bg-neutral-50 transition-colors uppercase tracking-wider mt-6"
          >
            Verify Skills
          </Link>
        </div>

        {/* Card 3: Seasonal Quest Progress */}
        <div className="md:col-span-2 bg-card rounded-3xl p-6 border border-border-dark flex flex-col justify-between hover:border-accent/40 transition-all">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 border border-purple-500/20 text-[9px] font-mono font-bold tracking-wide uppercase">
                Active Season Quest
              </span>
              <h4 className="font-heading font-extrabold text-lg text-neutral-900 uppercase mt-2">
                Constellation of Rhythms
              </h4>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted font-mono">
              <Calendar size={14} />
              <span>27 days left</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-neutral-900">
              <span>Earn 25 Quest Points</span>
              <span className="font-mono text-accent">08 / 25</span>
            </div>
            <div className="grid gap-1.5 h-6" style={{ gridTemplateColumns: "repeat(25, minmax(0, 1fr))" }}>
              {[...Array(25)].map((_, i) => {
                const isCompleted = i < 8;
                return (
                  <div
                    key={i}
                    className={`h-full rounded-md border transition-all ${
                      isCompleted
                        ? "bg-accent border-accent shadow-glow-xs"
                        : "bg-surface border-border-dark"
                    }`}
                  ></div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-border-dark flex items-center justify-between text-xs text-muted">
            <span>Pass any 5 proctored exams to earn bonus badge</span>
            <Link href="/dashboard/leaderboard" className="text-accent font-bold hover:underline">
              Leaderboard &rarr;
            </Link>
          </div>
        </div>

        {/* Card 4: Quick Lookup */}
        <div className="bg-card rounded-3xl p-6 border border-border-dark flex flex-col justify-between hover:border-accent/40 transition-all">
          <div className="space-y-2 text-left">
            <h4 className="font-heading font-extrabold text-base text-neutral-900 uppercase">
              Cert Verification
            </h4>
            <p className="text-xs text-muted">Instantly check credential validity</p>
          </div>

          <form action="/verify" method="GET" className="space-y-2 mt-4">
            <input
              type="text"
              name="id"
              placeholder="YUKTI-2026-..."
              className="w-full px-4 py-2.5 rounded-xl bg-surface border border-border-dark text-neutral-900 font-mono text-xs focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck size={16} />
              <span>Verify Status</span>
            </button>
          </form>

          <span className="text-[10px] text-muted block mt-4 font-mono">
            Secure Cryptographic Verify
          </span>
        </div>

      </div>

      {/* Recommended Assessments Grid */}
      <div className="space-y-4">
        <h3 className="font-heading font-extrabold text-xl text-neutral-900 uppercase tracking-tight">
          Recommended Assessments
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendations.map((rec) => (
            <div
              key={rec.slug}
              className="bg-card border border-border-dark rounded-3xl p-6 flex flex-col justify-between hover:border-accent/40 hover:scale-[1.01] transition-all"
            >
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-start">
                  <span className="px-2 py-0.5 rounded bg-surface border border-border-dark text-[9px] font-mono font-bold tracking-wide uppercase text-neutral-800">
                    {rec.difficulty}
                  </span>
                  <span className="text-[10px] font-mono text-muted">{rec.duration}</span>
                </div>
                <h4 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
                  {rec.title}
                </h4>
                <p className="text-xs text-muted leading-relaxed">
                  {rec.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border-dark flex items-center justify-between">
                <span className="text-[10px] font-mono text-muted">{rec.questions} Questions</span>
                <Link
                  href={`/assessment/${rec.slug}`}
                  className="px-4 py-2 rounded-xl bg-accent/10 border border-accent/20 text-accent font-bold text-xs hover:bg-accent hover:text-white transition-all flex items-center gap-1"
                >
                  <span>Info</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
