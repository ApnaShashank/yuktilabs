import React from "react";
import Link from "next/link";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Clock,
  BookOpen,
  Exam,
  CheckCircle,
  ShieldWarning,
} from "@phosphor-icons/react/dist/ssr";
import { checkEnrollmentAction, getActiveAttemptAction, calculateReadiness } from "@/app/actions/assessment";
import EnrollButton from "@/components/EnrollButton";

export default async function AssessmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { slug } = await params;
  const { db } = await connectToDatabase();
  const dbAssess = await db.collection("assessments").findOne({ slug });

  if (!dbAssess) {
    redirect("/dashboard/assessments");
  }

  const readiness = await calculateReadiness(db, dbAssess);
  const qCount = readiness.comingSoon ? (dbAssess.mcqRequired + dbAssess.writtenRequired) : readiness.totalAvailable;

  const assessment = {
    title: dbAssess.title || dbAssess.name || "Official Skill Evaluation",
    slug,
    difficulty: dbAssess.difficulty || "Intermediate",
    duration: `${Math.round(dbAssess.duration / 60)} Mins`,
    questions: qCount,
    passingMarks: `${dbAssess.passingMarks || 70}%`,
    skills: dbAssess.skills || [dbAssess.category, "Problem Solving", "System Architecture", "Security Protocols"],
    description: dbAssess.description || "Official timed skill assessment. Pass this evaluation to instantly claim your cryptographic certification."
  };

  const { enrolled } = await checkEnrollmentAction(slug);
  const activeAttempt = await getActiveAttemptAction(slug);

  return (
    <main className="min-h-screen bg-dark py-12 px-4 sm:px-6 lg:px-8 text-left">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Back Link */}
        <Link
          href="/dashboard/assessments"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-neutral-900 transition-colors uppercase font-mono"
        >
          <ArrowLeft size={14} /> Back to Catalog
        </Link>
 
        {/* Card Block Info */}
        <div className="bg-card border border-border-dark rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-dark pb-6">
            <div className="space-y-2">
              <span className="px-2.5 py-0.5 rounded bg-accent/10 border border-accent/25 text-[10px] font-mono font-bold tracking-wide uppercase text-accent">
                {assessment.difficulty}
              </span>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-neutral-900 uppercase">
                {assessment.title}
              </h1>
            </div>
            
            <EnrollButton
              slug={slug}
              initialEnrolled={enrolled}
              activeAttemptId={activeAttempt ? activeAttempt._id.toString() : null}
              comingSoon={readiness.comingSoon}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase text-muted">Test Description</h4>
            <p className="text-sm text-neutral-800 leading-relaxed font-medium">
              {assessment.description}
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4">
            <div className="bg-surface border border-border-dark rounded-2xl p-4 text-center">
              <Clock size={20} className="text-accent mx-auto mb-2" />
              <span className="text-[10px] font-mono font-bold uppercase text-muted">Duration</span>
              <h5 className="font-bold text-sm text-neutral-900 mt-0.5">{assessment.duration}</h5>
            </div>
            <div className="bg-surface border border-border-dark rounded-2xl p-4 text-center">
              <Exam size={20} className="text-accent mx-auto mb-2" />
              <span className="text-[10px] font-mono font-bold uppercase text-muted">Questions</span>
              <h5 className="font-bold text-sm text-neutral-900 mt-0.5">{assessment.questions} Qs</h5>
            </div>
            <div className="bg-surface border border-border-dark rounded-2xl p-4 text-center">
              <BookOpen size={20} className="text-accent mx-auto mb-2" />
              <span className="text-[10px] font-mono font-bold uppercase text-muted">Passing score</span>
              <h5 className="font-bold text-sm text-neutral-900 mt-0.5">{assessment.passingMarks}</h5>
            </div>
            <div className="bg-surface border border-border-dark rounded-2xl p-4 text-center">
              <ShieldWarning size={20} className="text-accent mx-auto mb-2" />
              <span className="text-[10px] font-mono font-bold uppercase text-muted">Security</span>
              <h5 className="font-bold text-sm text-neutral-900 mt-0.5">Protected</h5>
            </div>
          </div>

          {/* Skills Covered */}
          <div className="space-y-3 pt-2">
            <h4 className="font-mono text-xs font-bold uppercase text-muted">Key Skills Covered</h4>
            <div className="flex flex-wrap gap-2">
              {assessment.skills.map((skill: string) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full bg-surface border border-border-dark text-xs font-semibold text-neutral-900 flex items-center gap-1.5"
                >
                  <CheckCircle size={14} className="text-success fill-success" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
