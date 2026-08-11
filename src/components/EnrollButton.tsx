"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { enrollInAssessmentAction } from "@/app/actions/assessment";
import { Spinner, PlusCircle, PlayCircle, ArrowsClockwise } from "@phosphor-icons/react";

interface EnrollButtonProps {
  slug: string;
  initialEnrolled: boolean;
  activeAttemptId: string | null;
  comingSoon?: boolean;
}

export default function EnrollButton({ slug, initialEnrolled, activeAttemptId, comingSoon = false }: EnrollButtonProps) {
  const router = useRouter();
  const [enrolled, setEnrolled] = useState(initialEnrolled);
  const [loading, setLoading] = useState(false);

  if (comingSoon) {
    return (
      <button disabled className="px-6 py-3 rounded-2xl bg-neutral-100 border border-border-dark text-neutral-400 font-extrabold text-sm flex items-center justify-center gap-2 shrink-0 cursor-not-allowed uppercase font-mono">
        Coming Soon
      </button>
    );
  }

  const handleEnroll = async () => {
    setLoading(true);
    try {
      const res = await enrollInAssessmentAction(slug);
      if (res.success) {
        setEnrolled(true);
        router.refresh();
      } else {
        alert(res.error || "Enrollment failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStart = () => {
    if (activeAttemptId) {
      router.push(`/assessment/${slug}/start`);
    } else {
      router.push(`/assessment/${slug}/rules`);
    }
  };

  if (loading) {
    return (
      <button disabled className="px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm flex items-center justify-center gap-2 shrink-0">
        <Spinner size={16} className="animate-spin" />
        <span>Processing...</span>
      </button>
    );
  }

  if (!enrolled) {
    return (
      <button
        onClick={handleEnroll}
        className="px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors text-center cursor-pointer flex items-center gap-2 shrink-0 shadow-sm"
      >
        <PlusCircle size={18} weight="bold" />
        <span>Enroll in Course</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleStart}
      className="px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors text-center cursor-pointer flex items-center gap-2 shrink-0 shadow-sm"
    >
      {activeAttemptId ? (
        <>
          <ArrowsClockwise size={18} weight="bold" />
          <span>Continue Test</span>
        </>
      ) : (
        <>
          <PlayCircle size={18} weight="bold" />
          <span>Start Test</span>
        </>
      )}
    </button>
  );
}
