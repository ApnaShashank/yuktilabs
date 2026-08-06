import React from "react";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { redirect } from "next/navigation";
import {
  CheckCircle,
  XCircle,
  Trophy,
  ArrowRight,
  House,
  Certificate,
  ArrowsClockwise,
} from "@phosphor-icons/react/dist/ssr";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { id } = await params;
  const { db } = await connectToDatabase();
  const { ObjectId } = require("mongodb");

  let attempt = null;
  try {
    attempt = await db.collection("attempts").findOne({ _id: new ObjectId(id) });
  } catch (e) {
    // Invalid ObjectId
  }

  if (!attempt) {
    redirect("/dashboard");
  }

  const passed = attempt.passed;
  const score = attempt.score;
  const title = attempt.assessmentTitle || "Skills Evaluation";

  // Look up certificate if passed
  let cert = null;
  if (passed) {
    cert = await db.collection("certificates").findOne({ attemptId: id });
  }

  return (
    <main className="min-h-screen bg-dark py-12 px-4 sm:px-6 lg:px-8 text-left flex items-center justify-center">
      <div className="w-full max-w-xl bg-card border border-border-dark rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl text-center">
        
        {/* Top Icon Banner */}
        <div className="flex flex-col items-center space-y-4">
          {passed ? (
            <>
              <div className="w-20 h-20 rounded-3xl bg-success/15 border border-success/30 flex items-center justify-center text-success animate-bounce">
                <CheckCircle size={44} weight="fill" />
              </div>
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-success/10 text-success text-[10px] font-mono font-bold uppercase tracking-wider">
                  Evaluation Passed
                </span>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 uppercase pt-2">
                  Congratulations!
                </h1>
                <p className="text-xs text-muted max-w-sm mx-auto leading-relaxed">
                  You successfully verified your skills in {title} and unlocked your official certificate.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-3xl bg-danger/15 border border-danger/30 flex items-center justify-center text-danger">
                <XCircle size={44} weight="fill" />
              </div>
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-danger/10 text-danger text-[10px] font-mono font-bold uppercase tracking-wider">
                  Evaluation Failed
                </span>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 uppercase pt-2">
                  Keep Improving
                </h1>
                <p className="text-xs text-muted max-w-sm mx-auto leading-relaxed">
                  You scored below the passing threshold of 70% in {title}. Re-evaluate your skills and attempt again.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Score Card Panel */}
        <div className="bg-surface border border-border-dark rounded-2xl p-6 grid grid-cols-2 gap-4">
          <div className="text-center border-r border-border-dark/65">
            <span className="text-[10px] font-mono font-bold uppercase text-muted">Your Score</span>
            <h4 className={`font-heading font-extrabold text-3xl mt-1 ${passed ? "text-success" : "text-danger"}`}>
              {score}%
            </h4>
          </div>
          <div className="text-center">
            <span className="text-[10px] font-mono font-bold uppercase text-muted">Passing threshold</span>
            <h4 className="font-heading font-extrabold text-3xl text-neutral-900 mt-1">
              70%
            </h4>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          {passed && cert ? (
            <Link
              href={`/certificate/${cert.certificateNumber}`}
              className="w-full py-3.5 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer shadow-glow-sm"
            >
              <Certificate size={18} weight="bold" />
              <span>View Certificate</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          ) : (
            <Link
              href={`/assessment/${attempt.assessmentSlug}`}
              className="w-full py-3.5 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer shadow-glow-sm"
            >
              <ArrowsClockwise size={18} weight="bold" />
              <span>Retry Assessment</span>
            </Link>
          )}

          <Link
            href="/dashboard"
            className="w-full py-3.5 rounded-2xl bg-surface border border-border-dark text-neutral-900 font-extrabold text-sm hover:bg-card hover:border-accent/40 transition-all flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer"
          >
            <House size={18} />
            <span>Return to Dashboard</span>
          </Link>
        </div>

      </div>
    </main>
  );
}
