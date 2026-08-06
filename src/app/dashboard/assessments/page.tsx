"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MagnifyingGlass,
  Lightning,
  Brain,
  Cpu,
  CodeBlock,
  Atom,
  ShieldCheckered,
  Cloud,
  Layout,
  Database,
  Palette,
  ArrowRight,
  DeviceMobile,
  GitBranch,
  Gear,
} from "@phosphor-icons/react";
import { getAssessmentsAction } from "@/app/actions/assessment";

interface AssessmentItem {
  slug: string;
  title: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  duration: number; // in seconds
  questions: number;
  description: string;
  comingSoon?: boolean;
  published?: boolean;
}

const getIcon = (slug: string) => {
  switch (slug) {
    case "html-css":
      return <Layout size={24} />;
    case "js-dev":
      return <Lightning size={24} />;
    case "py-systems":
      return <CodeBlock size={24} />;
    case "ai-ml":
      return <Brain size={24} />;
    case "cyber-sec":
      return <ShieldCheckered size={24} />;
    case "k8s-cloud":
      return <Cloud size={24} />;
    case "frontend-path":
      return <Atom size={24} />;
    case "backend-path":
      return <Database size={24} />;
    case "mobile-dev":
      return <DeviceMobile size={24} />;
    case "git-ops":
      return <GitBranch size={24} />;
    default:
      return <Palette size={24} />;
  }
};

export default function AssessmentsCatalogPage() {
  const [assessments, setAssessments] = useState<AssessmentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchVal, setSearchVal] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "languages" | "developer">("all");

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAssessmentsAction();
        // Users should only see published assessments
        const publishedOnly = data.filter((item: any) => item.published);
        setAssessments(publishedOnly);
      } catch (err) {
        console.error("Failed to load assessments catalog:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const formatDuration = (secs: number) => {
    return `${Math.round(secs / 60)} Mins`;
  };

  const filtered = assessments.filter((item) => {
    const isDeveloperPath =
      item.slug.endsWith("-path") ||
      item.category === "Frontend" ||
      item.category === "Backend";
    const group = isDeveloperPath ? "developer" : "languages";

    const matchesTab = activeTab === "all" || group === activeTab;
    const matchesSearch =
      item.title.toLowerCase().includes(searchVal.toLowerCase()) ||
      item.description.toLowerCase().includes(searchVal.toLowerCase());
    return matchesTab && matchesSearch;
  });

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

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between bg-card border border-border-dark p-4 rounded-2xl">
        
        {/* Tab Filters */}
        <div className="flex items-center gap-2">
          {(["all", "languages", "developer"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                activeTab === tab
                  ? "bg-accent text-white"
                  : "bg-surface border border-border-dark text-muted hover:border-accent/40"
              }`}
            >
              {tab === "all" ? "All Tracks" : tab === "languages" ? "Languages & Tech" : "Developer Paths"}
            </button>
          ))}
        </div>

        {/* Search Input Box */}
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="Search assessments..."
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent font-medium"
          />
          <MagnifyingGlass size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-card border border-border-dark rounded-3xl p-6 h-40 animate-pulse space-y-4" />
          ))}
        </div>
      ) : (
        /* Catalog Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const isComingSoon = item.comingSoon || item.questions === 0;

            return (
              <div
                key={item.slug}
                className={`bg-card border border-border-dark rounded-3xl p-6 flex items-start gap-4 hover:border-accent/40 hover:scale-[1.005] transition-all relative group ${
                  isComingSoon ? "opacity-75" : ""
                }`}
              >
                {/* Icon Block */}
                <div className="w-12 h-12 rounded-2xl bg-surface border border-border-dark flex items-center justify-center text-accent shrink-0">
                  {getIcon(item.slug)}
                </div>

                {/* Content Details */}
                <div className="flex-1 space-y-3 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-surface border border-border-dark text-[9px] font-mono font-bold tracking-wide uppercase text-neutral-800">
                        {item.difficulty}
                      </span>
                      {isComingSoon && (
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] font-mono font-bold tracking-wide uppercase text-amber-600 animate-pulse">
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-muted">{formatDuration(item.duration)}</span>
                  </div>

                  <h4 className="font-heading font-extrabold text-xl text-neutral-900 truncate uppercase">
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-border-dark">
                    <span className="text-[10px] font-mono text-muted">{isComingSoon ? "0" : item.questions} Questions</span>
                    {isComingSoon ? (
                      <span className="px-3 py-1.5 rounded-xl border border-border-dark text-[10px] font-mono font-bold text-muted uppercase">
                        Pending
                      </span>
                    ) : (
                      <Link
                        href={`/assessment/${item.slug}`}
                        className="px-4 py-2 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Select</span>
                        <ArrowRight size={12} weight="bold" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!loading && filtered.length === 0 && (
        <div className="text-center py-16 space-y-4 bg-card border border-border-dark rounded-3xl">
          <div className="text-muted text-4xl">📭</div>
          <h4 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
            No Assessments Found
          </h4>
          <p className="text-xs text-muted max-w-sm mx-auto">
            Try adjusting your filters or search keywords to explore other certificate evaluation modules.
          </p>
        </div>
      )}

    </div>
  );
}
