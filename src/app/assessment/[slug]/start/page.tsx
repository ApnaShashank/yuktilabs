"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getAssessmentQuestions,
  createAttempt,
  submitAttempt,
  getAssessmentDuration,
  getActiveAttemptAction,
  saveAttemptProgressAction
} from "@/app/actions/assessment";
import {
  Timer,
  Flag,
  ArrowRight,
  ArrowLeft,
  ShieldWarning,
  Spinner,
  Clock,
  Warning,
  X,
  CheckCircle,
} from "@phosphor-icons/react";

// ─── Warning Modal ────────────────────────────────────────────────────────────
function WarningModal({ count, onDismiss }: { count: number; onDismiss: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-amber-500/40 rounded-3xl p-8 max-w-md w-full space-y-5 shadow-2xl text-center animate-in fade-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-500 mx-auto">
          <Warning size={36} weight="fill" />
        </div>
        <div className="space-y-2">
          <h3 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">
            Test Switch Warning
          </h3>
          <p className="text-sm text-muted leading-relaxed">
            Leaving the exam screen is monitored. You are being redirected to the test details page where you can continue when ready.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Submit Confirmation Modal ────────────────────────────────────────────────
function SubmitConfirmModal({
  answeredCount,
  totalCount,
  onConfirm,
  onCancel,
}: {
  answeredCount: number;
  totalCount: number;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const unanswered = totalCount - answeredCount;
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-border-dark rounded-3xl p-8 max-w-md w-full space-y-5 shadow-2xl text-center">
        <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent mx-auto">
          <CheckCircle size={36} />
        </div>
        <div className="space-y-2">
          <h3 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">
            Finish and Submit?
          </h3>
          <p className="text-sm text-muted leading-relaxed">
            You have answered <span className="font-bold text-neutral-900">{answeredCount}</span> of{" "}
            <span className="font-bold text-neutral-900">{totalCount}</span> questions.
            {unanswered > 0 && (
              <span className="text-amber-600 font-semibold"> {unanswered} question{unanswered > 1 ? "s" : ""} remaining.</span>
            )}
          </p>
          <p className="text-xs text-muted">This will finish your test and calculate your final grade.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-900 font-bold text-sm hover:bg-card transition-colors uppercase tracking-wide"
          >
            Review Answers
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors uppercase tracking-wide"
          >
            Submit Test
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Init Error Modal ─────────────────────────────────────────────────────────
function InitErrorModal({ onReturn }: { onReturn: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-danger/40 rounded-3xl p-8 max-w-md w-full space-y-5 shadow-2xl text-center">
        <div className="w-16 h-16 rounded-2xl bg-danger/10 border border-danger/25 flex items-center justify-center text-danger mx-auto">
          <X size={36} />
        </div>
        <div className="space-y-2">
          <h3 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">
            Session Error
          </h3>
          <p className="text-sm text-muted leading-relaxed">
            Unable to initialize your test session. Please return to the catalog page and try again.
          </p>
        </div>
        <button
          onClick={onReturn}
          className="w-full py-3 rounded-2xl bg-danger text-white font-extrabold text-sm hover:opacity-90 transition-opacity uppercase tracking-wide"
        >
          Return to Details
        </button>
      </div>
    </div>
  );
}

// ─── Main Assessment Engine ───────────────────────────────────────────────────
export default function AssessmentEnginePage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [questions, setQuestions] = useState<any[]>([]);
  const [mcqQuestions, setMcqQuestions] = useState<any[]>([]);
  const [writtenQuestions, setWrittenQuestions] = useState<any[]>([]);
  const [currentSection, setCurrentSection] = useState<"mcq" | "written">("mcq");
  const [showSectionTransition, setShowSectionTransition] = useState(false);

  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [warnings, setWarnings] = useState(0);
  const [timeLeft, setTimeLeft] = useState(1200);
  const [submitting, setSubmitting] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [initError, setInitError] = useState(false);

  // Modal states
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const warningCount = useRef(0);
  const answersRef = useRef<Record<string, string>>({});
  const attemptIdRef = useRef<string | null>(null);
  const submittingRef = useRef(false);
  const timeLeftRef = useRef(timeLeft);

  // Keep refs in sync
  useEffect(() => { answersRef.current = answers; }, [answers]);
  useEffect(() => { attemptIdRef.current = attemptId; }, [attemptId]);
  useEffect(() => { submittingRef.current = submitting; }, [submitting]);
  useEffect(() => { timeLeftRef.current = timeLeft; }, [timeLeft]);

  // Initialize exam or load existing progress
  useEffect(() => {
    async function initExam() {
      try {
        const [questList, duration] = await Promise.all([
          getAssessmentQuestions(slug),
          getAssessmentDuration(slug),
        ]);

        const mcqs = questList.filter((q: any) => q.type !== "written");
        const writtens = questList.filter((q: any) => q.type === "written");
        
        setQuestions(questList);
        setMcqQuestions(mcqs);
        setWrittenQuestions(writtens);

        const activeAttempt = await getActiveAttemptAction(slug);
        if (activeAttempt) {
          setAttemptId(activeAttempt._id);
          setAnswers(activeAttempt.answers || {});
          setTimeLeft(activeAttempt.timeLeft || duration);
        } else {
          const id = await createAttempt(slug);
          setAttemptId(id);
          setTimeLeft(duration);
        }
        setInitialized(true);
      } catch (err) {
        console.error(err);
        setInitError(true);
      }
    }
    initExam();
  }, [slug]);

  const handleForceSubmit = useCallback(async () => {
    if (!attemptIdRef.current || submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      await submitAttempt(attemptIdRef.current, answersRef.current);
      router.push(`/assessment/result/${attemptIdRef.current}`);
    } catch {
      router.push("/dashboard");
    }
  }, [router]);

  const handleSecurityViolation = useCallback(async () => {
    if (!attemptIdRef.current || submittingRef.current) return;
    try {
      await saveAttemptProgressAction(attemptIdRef.current, answersRef.current, timeLeftRef.current);
    } catch {}

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    router.push(`/assessment/${slug}`);
  }, [slug, router]);

  // Anti-cheat & screen security protection
  useEffect(() => {
    if (!initialized) return;

    // Trigger fullscreen
    const docEl = document.documentElement;
    if (docEl.requestFullscreen) {
      docEl.requestFullscreen().catch(() => {});
    }

    const blockContextMenu = (e: MouseEvent) => e.preventDefault();
    const blockCopyPaste = (e: ClipboardEvent) => e.preventDefault();
    
    const handleVisibility = () => {
      if (document.hidden) {
        warningCount.current += 1;
        setWarnings(warningCount.current);
        setShowWarningModal(true);
        setTimeout(() => {
          handleSecurityViolation();
        }, 2200);
      }
    };

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && !submittingRef.current) {
        warningCount.current += 1;
        setWarnings(warningCount.current);
        setShowWarningModal(true);
        setTimeout(() => {
          handleSecurityViolation();
        }, 2200);
      }
    };

    document.addEventListener("contextmenu", blockContextMenu);
    document.addEventListener("copy", blockCopyPaste);
    document.addEventListener("cut", blockCopyPaste);
    document.addEventListener("paste", blockCopyPaste);
    document.addEventListener("visibilitychange", handleVisibility);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("contextmenu", blockContextMenu);
      document.removeEventListener("copy", blockCopyPaste);
      document.removeEventListener("cut", blockCopyPaste);
      document.removeEventListener("paste", blockCopyPaste);
      document.removeEventListener("visibilitychange", handleVisibility);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [initialized, handleSecurityViolation]);

  // Timer countdown
  useEffect(() => {
    if (!initialized || submitting) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleForceSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [initialized, submitting, handleForceSubmit]);

  // Heartbeat to auto-save candidate answers map
  useEffect(() => {
    if (!initialized || !attemptId || submitting) return;
    const saveInterval = setInterval(async () => {
      try {
        await saveAttemptProgressAction(attemptId, answersRef.current, timeLeftRef.current);
      } catch (err) {
        console.error("Auto-save progress failed:", err);
      }
    }, 10000); // Save every 10 seconds
    return () => clearInterval(saveInterval);
  }, [initialized, attemptId, submitting]);

  const handleManualSubmit = () => setShowSubmitModal(true);

  const getWordLimits = (q: any) => {
    let min = q.minWords;
    let max = q.maxWords;
    if (min !== undefined && min !== null && max !== undefined && max !== null) {
      return { min, max };
    }

    const s = slug.toLowerCase();
    let level = "beginner";
    if (s.includes("-intermediate-") || s.includes("intermediate")) level = "intermediate";
    else if (s.includes("-advanced-") || s.includes("advanced")) level = "advanced";

    const defaultMin = level === "advanced" ? 50 : level === "intermediate" ? 30 : 20;
    const defaultMax = level === "advanced" ? 200 : level === "intermediate" ? 150 : 100;

    return {
      min: min !== undefined && min !== null ? min : defaultMin,
      max: max !== undefined && max !== null ? max : defaultMax
    };
  };

  const handleAnswerSelect = async (questionId: string, value: string) => {
    const q = questions.find(item => item.id === questionId);
    if (q && q.type === "written") {
      const { max } = getWordLimits(q);
      const words = value.trim().replace(/[\s\t\r\n]+/g, " ").split(" ").filter(Boolean);
      if (words.length > max) {
        const prevVal = answers[questionId] || "";
        if (value.length > prevVal.length) {
          return;
        }
      }
    }
    const updated = { ...answers, [questionId]: value };
    setAnswers(updated);
    if (attemptId) {
      // Proactively save answers on click for redundancy
      saveAttemptProgressAction(attemptId, updated, timeLeft).catch(() => {});
    }
  };

  const toggleFlag = (questionId: string) => {
    setFlagged((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const isLowTime = timeLeft <= 120;

  if (initError) {
    return <InitErrorModal onReturn={() => router.push(`/assessment/${slug}`)} />;
  }

  if (!initialized || questions.length === 0) {
    return (
      <main className="min-h-screen bg-dark flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center">
          <Spinner size={32} className="animate-spin text-accent" />
        </div>
        <div className="text-center space-y-1">
          <p className="text-sm font-bold text-neutral-900 uppercase font-mono tracking-wider">
            Loading Test Session
          </p>
          <p className="text-xs text-muted">Preparing your answers bank...</p>
        </div>
      </main>
    );
  }

  const currentQuestionsList = currentSection === "mcq" ? mcqQuestions : writtenQuestions;
  const currentQuestion = currentQuestionsList[currentIndex];
  const totalQuestions = questions.length;
  const progressPercent = Math.round(((Object.keys(answers).length) / totalQuestions) * 100);
  const answeredCount = Object.keys(answers).length;

  return (
    <main className="min-h-screen bg-dark flex flex-col justify-between text-left select-none relative z-10">

      {/* Modals */}
      {showWarningModal && (
        <WarningModal count={warnings} onDismiss={() => setShowWarningModal(false)} />
      )}
      {showSubmitModal && (
        <SubmitConfirmModal
          answeredCount={answeredCount}
          totalCount={totalQuestions}
          onConfirm={() => { setShowSubmitModal(false); handleForceSubmit(); }}
          onCancel={() => setShowSubmitModal(false)}
        />
      )}

      {/* Engine Header */}
      <header className="sticky top-0 z-30 h-20 bg-card border-b border-border-dark px-4 sm:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
            <ShieldWarning size={20} />
          </div>
          <div>
            <h4 className="font-heading font-extrabold text-sm text-neutral-900 uppercase">
              SECURITY ACTIVE
            </h4>
            <p className="text-[10px] font-mono font-bold uppercase tracking-wide text-muted">
              Auto-Saving Answers
            </p>
          </div>
        </div>

        {/* Section Timeline Indicator */}
        <div className="hidden md:flex items-center gap-4 text-xs font-bold uppercase">
          <span className={`px-3 py-1.5 rounded-xl border ${currentSection === "mcq" ? "bg-accent text-white border-accent" : "bg-surface border-border-dark text-neutral-900"}`}>
            Part 1: Multiple Choice
          </span>
          <span className="text-muted">→</span>
          <span className={`px-3 py-1.5 rounded-xl border ${currentSection === "written" ? "bg-accent text-white border-accent" : "bg-surface border-border-dark text-muted"}`}>
            Part 2: Written Answers
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl border font-mono text-sm font-bold transition-colors ${
            isLowTime
              ? "bg-danger/10 border-danger/30 text-danger"
              : "bg-surface border-border-dark text-neutral-900"
          }`}>
            <Clock size={16} className={isLowTime ? "text-danger" : "text-accent"} />
            <span>{formatTime(timeLeft)}</span>
          </div>

          <button
            onClick={handleManualSubmit}
            disabled={submitting}
            className="px-5 py-2 rounded-xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider cursor-pointer disabled:opacity-60"
          >
            {submitting ? <Spinner size={14} className="animate-spin" /> : "Submit"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Question Panel */}
        {/* Question Panel / Section Transition Screen */}
        {showSectionTransition ? (
          <div className="lg:col-span-3 bg-card border border-border-dark rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center text-center space-y-6 min-h-120">
            <div className="w-16 h-16 rounded-3xl bg-accent/15 border border-accent/25 flex items-center justify-center text-accent animate-bounce">
              <CheckCircle size={36} weight="fill" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-mono font-bold uppercase tracking-wider">
                Part 1: Multiple Choice Completed
              </span>
              <h2 className="font-heading font-extrabold text-2xl text-neutral-900 uppercase pt-2">
                Begin Part 2: Written Evaluation
              </h2>
              <p className="text-xs text-muted leading-relaxed font-semibold">
                You have finished all multiple choice questions. The next section consists of long-form written prompts. Write clear, detailed, and structured explanations.
              </p>
            </div>
            <button
              onClick={() => {
                setShowSectionTransition(false);
                setCurrentSection("written");
                setCurrentIndex(0);
              }}
              className="px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors flex items-center gap-2 uppercase tracking-wider cursor-pointer shadow-glow-sm"
            >
              <span>Begin Written Part</span>
              <ArrowRight size={16} weight="bold" />
            </button>
          </div>
        ) : (
          <div className="lg:col-span-3 bg-card border border-border-dark rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-120">
            <div className="space-y-6">
              <div className="flex justify-between items-start border-b border-border-dark pb-4">
                <div className="space-y-2">
                  <span className="px-2 py-0.5 rounded bg-surface border border-border-dark text-[9px] font-mono font-bold tracking-wide uppercase text-neutral-800">
                    {currentSection === "mcq" ? "Part 1" : "Part 2"} — Question {currentIndex + 1} of {currentQuestionsList.length}
                  </span>
                  <h3 className="font-heading font-extrabold text-lg sm:text-xl text-neutral-900 mt-2 leading-snug">
                    {currentQuestion?.prompt}
                  </h3>
                </div>
                <button
                  onClick={() => toggleFlag(currentQuestion?.id)}
                  className={`p-2.5 rounded-xl border transition-all shrink-0 ml-4 ${
                    flagged[currentQuestion?.id]
                      ? "bg-amber-50 border-amber-300 text-amber-500"
                      : "bg-surface border-border-dark text-muted hover:border-accent/40"
                  }`}
                  title="Flag for review"
                  aria-label="Flag this question for review"
                >
                  <Flag size={18} weight={flagged[currentQuestion?.id] ? "fill" : "regular"} />
                </button>
              </div>

              {/* Answer Options */}
              <div className="space-y-3 pt-2">
                {currentQuestion?.type === "written" ? (() => {
                  const { min: qMin, max: qMax } = getWordLimits(currentQuestion);
                  const userText = answers[currentQuestion.id] || "";
                  const wordCount = userText.trim().replace(/[\s\t\r\n]+/g, " ").split(" ").filter(Boolean).length;
                  const wordsRemaining = Math.max(0, qMax - wordCount);
                  const isBelowMin = wordCount > 0 && wordCount < qMin;

                  return (
                    <div className="space-y-3">
                      <label htmlFor="written-answer" className="text-xs font-mono font-bold uppercase text-muted">
                        Type your written answer response below
                      </label>
                      <textarea
                        id="written-answer"
                        value={answers[currentQuestion.id] || ""}
                        onChange={(e) => handleAnswerSelect(currentQuestion.id, e.target.value)}
                        placeholder="Provide a detailed explanation answering the question prompt. Enter your text here..."
                        className="w-full min-h-45 p-4 text-sm rounded-2xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent font-medium leading-relaxed resize-y"
                      />
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-muted mt-1 font-mono gap-1.5">
                        <span>{wordCount} / {qMax} words ({wordsRemaining} remaining)</span>
                        {wordCount >= qMax && (
                          <span className="text-danger font-bold bg-danger/10 px-2 py-0.5 rounded">
                            Maximum {qMax} words allowed for this answer.
                          </span>
                        )}
                        {isBelowMin && (
                          <span className="text-amber-600 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                            Your answer is too short. Please provide at least {qMin} words.
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })() : (
                  <div className="grid grid-cols-1 gap-3">
                    {currentQuestion?.options.map((option: string) => {
                      const isSelected = answers[currentQuestion.id] === option;
                      return (
                        <button
                          key={option}
                          onClick={() => handleAnswerSelect(currentQuestion.id, option)}
                          className={`w-full px-5 py-3.5 rounded-2xl text-left text-sm font-semibold border transition-all flex items-center justify-between group ${
                            isSelected
                              ? "bg-accent/5 border-accent text-accent"
                              : "bg-surface border-border-dark text-neutral-900 hover:border-accent/45 hover:bg-card"
                          }`}
                        >
                          <span>{option}</span>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                            isSelected ? "border-accent bg-accent" : "border-border-dark group-hover:border-accent/45"
                          }`}>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 pt-4 border-t border-border-dark flex justify-between items-center">
              <button
                onClick={() => {
                  if (currentIndex > 0) {
                    setCurrentIndex(currentIndex - 1);
                  } else if (currentSection === "written") {
                    setCurrentSection("mcq");
                    setCurrentIndex(mcqQuestions.length - 1);
                  }
                }}
                disabled={currentIndex === 0 && currentSection === "mcq"}
                className={`px-4 py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  currentIndex === 0 && currentSection === "mcq"
                    ? "border-border-dark text-muted cursor-not-allowed"
                    : "border-border-dark text-neutral-900 bg-surface hover:bg-card cursor-pointer"
                }`}
                aria-label="Previous question"
              >
                <ArrowLeft size={14} weight="bold" />
                <span>Previous</span>
              </button>

              <span className="text-[10px] font-mono text-muted">
                {answeredCount}/{totalQuestions} answered
              </span>

              {currentIndex === currentQuestionsList.length - 1 ? (
                currentSection === "mcq" && writtenQuestions.length > 0 ? (
                  <button
                    onClick={() => {
                      setShowSectionTransition(true);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-accent bg-accent text-white hover:bg-accent-hover text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-glow-xs"
                  >
                    <span>Go to Written Part</span>
                    <ArrowRight size={14} weight="bold" />
                  </button>
                ) : (
                  <button
                    onClick={handleManualSubmit}
                    className="px-4 py-2.5 rounded-xl border border-accent bg-accent text-white hover:bg-accent-hover text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-glow-xs"
                  >
                    <span>Submit Test</span>
                    <CheckCircle size={14} weight="bold" />
                  </button>
                )
              ) : (
                <button
                  onClick={() => setCurrentIndex(currentIndex + 1)}
                  className="px-4 py-2.5 rounded-xl border border-border-dark text-neutral-900 bg-surface hover:bg-card text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
                  aria-label="Next question"
                >
                  <span>Next</span>
                  <ArrowRight size={14} weight="bold" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Navigator Panel */}
        <div className="bg-card border border-border-dark rounded-3xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-heading font-extrabold text-xs text-neutral-900 uppercase tracking-wide">
              Question Navigator
            </h4>

            {/* Section tabs */}
            <div className="flex gap-1 bg-surface border border-border-dark p-1 rounded-xl text-[10px] font-bold uppercase">
              <button
                onClick={() => { setCurrentSection("mcq"); setCurrentIndex(0); }}
                className={`flex-1 py-1.5 rounded-lg text-center ${currentSection === "mcq" ? "bg-accent text-white shadow-glow-xs" : "text-muted"}`}
              >
                MCQ
              </button>
              <button
                onClick={() => { setCurrentSection("written"); setCurrentIndex(0); }}
                className={`flex-1 py-1.5 rounded-lg text-center ${currentSection === "written" ? "bg-accent text-white shadow-glow-xs" : "text-muted"}`}
              >
                Written
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2 max-h-56 overflow-y-auto">
              {currentQuestionsList.map((q, i) => {
                const isCurrent = i === currentIndex;
                const isAnswered = !!answers[q.id];
                const isFlagged = flagged[q.id];

                let bgClass = "bg-surface border-border-dark text-neutral-900 hover:border-accent/40";
                if (isCurrent) bgClass = "bg-accent border-accent text-white shadow-glow-xs";
                else if (isFlagged) bgClass = "bg-amber-500 border-amber-500 text-white";
                else if (isAnswered) bgClass = "bg-success border-success text-white";

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(i)}
                    className={`aspect-square rounded-xl border text-xs font-mono font-bold flex items-center justify-center transition-all cursor-pointer ${bgClass}`}
                    aria-label={`Go to question ${i + 1}`}
                  >
                    {(i + 1).toString().padStart(2, "0")}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-2.5 pt-6 border-t border-border-dark mt-6 text-[10px] font-mono uppercase font-bold text-muted">
            {[
              { color: "bg-accent", label: "Active" },
              { color: "bg-success", label: "Answered" },
              { color: "bg-amber-500", label: "Flagged" },
              { color: "bg-surface border border-border-dark", label: "Unanswered" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className={`w-3.5 h-3.5 rounded ${color}`} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <footer className="bg-card border-t border-border-dark h-2 w-full" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="bg-accent h-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </footer>
    </main>
  );
}
