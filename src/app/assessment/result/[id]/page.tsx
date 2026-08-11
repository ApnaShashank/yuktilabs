import React from "react";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { redirect } from "next/navigation";
import crypto from "crypto";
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

  let attempt: any = null;
  try {
    attempt = await db.collection("attempts").findOne({ _id: new ObjectId(id) });
  } catch (e) {
    // Invalid ObjectId
  }

  if (!attempt) {
    redirect("/dashboard");
  }

  if (attempt.userId !== session.userId) {
    redirect("/dashboard");
  }

  // Self-Healing Evaluation Retry mechanism on page load
  if (attempt.pendingEvaluation) {
    try {
      const { evaluateWrittenAnswer } = require("@/lib/ai/evaluator");
      let allSucceeded = true;
      let totalPoints = 0;

      // Use the same question set that was assigned at attempt creation
      let questions: any[] = [];
      if (attempt.questionIds && attempt.questionIds.length > 0) {
        questions = await db.collection("questions")
          .find({ id: { $in: attempt.questionIds }, assessmentSlug: attempt.assessmentSlug })
          .toArray();
        questions.sort((a: any, b: any) =>
          attempt.questionIds.indexOf(a.id) - attempt.questionIds.indexOf(b.id)
        );
      } else {
        questions = await db.collection("questions")
          .find({ assessmentSlug: attempt.assessmentSlug, enabled: { $ne: false } })
          .toArray();
      }

      if (questions.length === 0) {
        const { ASSESSMENT_QUESTIONS, FALLBACK_QUESTIONS } = require("@/app/actions/assessment");
        questions = ASSESSMENT_QUESTIONS[attempt.assessmentSlug] || FALLBACK_QUESTIONS;
      }

      for (const q of questions) {
        const userAnswer = (attempt.answers || {})[q.id] || "";
        if (q.type === "written") {
          const evalResult = await evaluateWrittenAnswer(
            id,
            session.userId,
            attempt.assessmentSlug,
            q.id,
            userAnswer
          );
          if (evalResult.evaluationStatus === "FAILED" || evalResult.evaluationStatus === "PROCESSING") {
            allSucceeded = false;
          }
          totalPoints += (evalResult.finalScore || 0) / 100;
        } else {
          if (userAnswer.trim().toLowerCase() === (q.correctAnswer || "").trim().toLowerCase()) {
            totalPoints += 1;
          }
        }
      }

      if (allSucceeded) {
        // Divide by assigned question count for consistent scoring
        const assignedCount = attempt.questionIds?.length || questions.length;
        const pct = assignedCount > 0 ? Math.round((totalPoints / assignedCount) * 100) : 0;
        const passed = pct >= 70;

        await db.collection("attempts").updateOne(
          { _id: new ObjectId(id) },
          { $set: { score: pct, passed, pendingEvaluation: false } }
        );

        // Reload updated attempt
        attempt = await db.collection("attempts").findOne({ _id: new ObjectId(id) });

        if (passed) {
          const existingCert = await db.collection("certificates").findOne({ attemptId: id });
          if (!existingCert) {
            const randomBytes = crypto.randomBytes(6).toString("hex").toUpperCase();
            const year = new Date().getFullYear();
            const certNum = `YUKTI-${year}-${randomBytes}`;
            const user = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });

            const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B+" : "B";
            const digitalSig = crypto.createHash("sha256")
              .update(`${certNum}:${session.userId}:${id}`)
              .digest("hex")
              .substring(0, 32)
              .toUpperCase();

            await db.collection("certificates").insertOne({
              userId: session.userId,
              assessmentSlug: attempt.assessmentSlug,
              assessmentTitle: attempt.assessmentTitle,
              attemptId: id,
              certificateNumber: certNum,
              issueDate: new Date(),
              candidateName: user?.name || "Candidate",
              score: pct,
              grade,
              status: "active",
              version: "1.0",
              verificationUrl: `/verify?id=${certNum}`,
              digitalSignature: digitalSig,
            });

            await db.collection("users").updateOne(
              { _id: new ObjectId(session.userId) },
              { $inc: { "profile.xp": 250 } }
            );
          }
        }
      }
    } catch (err) {
      // Non-fatal: page still renders with pending state, retry on next load
    }
  }

  const passed = attempt.passed;
  const score = attempt.score;
  const title = attempt.assessmentTitle || "Skills Evaluation";

  // Look up certificate if passed and not pending evaluation
  let cert = null;
  if (passed && !attempt.pendingEvaluation) {
    cert = await db.collection("certificates").findOne({ attemptId: id });
  }

  // Load written evaluations feedback
  const evaluations = await db.collection("written_evaluations")
    .find({ attemptId: id, model: { $ne: "system-local-validator" } })
    .toArray();

  return (
    <main className="min-h-screen bg-dark py-12 px-4 sm:px-6 lg:px-8 text-left flex items-center justify-center">
      <div className="w-full max-w-xl bg-card border border-border-dark rounded-3xl p-6 sm:p-10 space-y-8 shadow-xl text-center">
        
        {/* Top Icon Banner */}
        <div className="flex flex-col items-center space-y-4">
          {attempt.pendingEvaluation ? (
            <>
              <div className="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 animate-pulse">
                <ArrowsClockwise size={44} className="animate-spin" />
              </div>
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 text-[10px] font-mono font-bold uppercase tracking-wider">
                  Evaluating Answers
                </span>
                <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 uppercase pt-2">
                  Evaluation Delayed
                </h1>
                <p className="text-xs text-muted max-w-sm mx-auto leading-relaxed">
                  Your written answers are safely submitted, but evaluation is temporarily delayed. Refresh to retry.
                </p>
              </div>
            </>
          ) : passed ? (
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
            <h4 className={`font-heading font-extrabold text-3xl mt-1 ${attempt.pendingEvaluation ? "text-amber-500" : passed ? "text-success" : "text-danger"}`}>
              {attempt.pendingEvaluation ? "--" : `${score}%`}
            </h4>
          </div>
          <div className="text-center">
            <span className="text-[10px] font-mono font-bold uppercase text-muted">Passing threshold</span>
            <h4 className="font-heading font-extrabold text-3xl text-neutral-900 mt-1">
              70%
            </h4>
          </div>
        </div>

        {/* Written Assessment Feedbacks */}
        {!attempt.pendingEvaluation && evaluations.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-border-dark text-left">
            <h3 className="font-heading font-extrabold text-sm text-neutral-900 uppercase text-center">Written Answers AI Evaluation</h3>
            <div className="space-y-3">
              {evaluations.map((ev: any, idx: number) => (
                <div key={ev._id || idx} className="bg-surface border border-border-dark p-4 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono font-bold text-muted uppercase">Question {idx + 1}</span>
                    <span className="font-mono font-bold text-accent">{ev.finalScore}%</span>
                  </div>
                  <p className="text-xs text-neutral-800 italic">&ldquo;{ev.feedback}&rdquo;</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          {attempt.pendingEvaluation ? (
            <button
              onClick={() => window.location.reload()}
              className="w-full py-3.5 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer shadow-glow-sm"
            >
              <ArrowsClockwise size={18} weight="bold" />
              <span>Retry Evaluation / Refresh</span>
            </button>
          ) : passed && cert ? (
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
