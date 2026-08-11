"use client";

import React from "react";
import AssessmentsGrid from "@/components/AssessmentsGrid";

export default function AssessmentsCatalogPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left animate-in fade-in duration-300">
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="font-heading font-extrabold text-3xl text-neutral-900 uppercase">
          Skill Assessments
        </h2>
        <p className="text-sm text-muted">
          Select a certification track, pass the proctored timed exam, and earn your credentials instantly.
        </p>
      </div>

      <AssessmentsGrid />
    </div>
  );
}
