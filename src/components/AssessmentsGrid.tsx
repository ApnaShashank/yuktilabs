"use client";

import React, { useState, useEffect } from "react";
import {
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
  MagnifyingGlass,
} from "@phosphor-icons/react";
import Link from "next/link";
import { getAssessmentsAction } from "@/app/actions/assessment";

interface AssessmentRecord {
  slug: string;
  title: string;
  category: string;
  difficulty: string;
  duration: number; // in seconds
  questions: number;
  comingSoon?: boolean;
  published?: boolean;
  description: string;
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
    default:
      return <Palette size={24} />;
  }
};

const getBgStyle = (index: number) => {
  const styles = ["dark", "accent", "light"];
  return styles[index % styles.length] as "dark" | "accent" | "light";
};

export default function AssessmentsGrid() {
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "languages" | "developer">("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAssessmentsAction();
        // Only show published certificates on the landing page
        const publishedOnly = data.filter((item: any) => item.published);
        setAssessments(publishedOnly);
      } catch (err) {
        console.error("Failed to load assessments:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter based on tab and search query
  const filteredItems = assessments.filter((item) => {
    // Determine category group
    const isDeveloperPath =
      item.slug.endsWith("-path") ||
      item.category === "Frontend" ||
      item.category === "Backend";
    const group = isDeveloperPath ? "developer" : "languages";

    const matchesTab = activeTab === "all" || group === activeTab;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const formatDuration = (secs: number) => {
    return `${Math.round(secs / 60)} Mins`;
  };

  return (
    <section id="assessments" className="py-16 bg-dark border-t border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto animate-in fade-in duration-500">
          <div className="inline-flex items-center justify-center px-4 py-1 rounded-full bg-accent/10 border border-accent/25 text-xs font-semibold text-accent">
            Earn Verified Credentials
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-neutral-900 tracking-tight uppercase">
            Official Certificate Programs
          </h2>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            Select a timed assessment matching your experience level to earn your official credentials in specific technology domains or developer career paths.
          </p>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto bg-card border border-border-dark p-4 rounded-3xl">
          {/* Category Tabs Selectors */}
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { id: "all", label: "All Programs" },
              { id: "languages", label: "Languages & Tech" },
              { id: "developer", label: "Developer Paths" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase border transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-accent border-accent text-white"
                    : "bg-surface border-border-dark text-muted hover:border-accent/40"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search evaluations..."
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent font-medium transition-all"
            />
            <MagnifyingGlass size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          </div>
        </div>

        {loading ? (
          /* Shimmer Loading State */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-card border border-border-dark rounded-3xl p-6 h-40 animate-pulse space-y-4">
                <div className="h-4 w-20 bg-surface rounded" />
                <div className="h-6 w-3/4 bg-surface rounded" />
                <div className="h-4 w-full bg-surface rounded" />
              </div>
            ))}
          </div>
        ) : (
          /* 2-Column Grid Layout of Certificate Program Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {filteredItems.map((item, idx) => {
              const bgStyle = getBgStyle(idx);
              const isComingSoon = item.comingSoon || item.questions === 0;

              // Render Cards based on design layout styles
              if (bgStyle === "accent" && !isComingSoon) {
                return (
                  <Link
                    href={`/assessment/${item.slug}`}
                    key={item.slug}
                    className="bg-accent rounded-3xl p-6 text-white flex items-center justify-between gap-6 cursor-pointer hover:scale-[1.005] hover:shadow-glow transition-all"
                  >
                    <div className="space-y-3 text-left min-w-0">
                      <span className="px-2 py-0.5 rounded bg-black/10 text-[9px] font-mono font-bold tracking-wide uppercase text-white">
                        {item.category}
                      </span>
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight leading-none uppercase text-white truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-white/95 leading-relaxed truncate font-medium">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-3 pt-2 text-[10px] font-mono text-white/80 font-bold uppercase">
                        <span>{formatDuration(item.duration)}</span>
                        <span>•</span>
                        <span>{item.questions} Questions</span>
                        <span>•</span>
                        <span>{item.difficulty}</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white shrink-0">
                      {getIcon(item.slug)}
                    </div>
                  </Link>
                );
              }

              if (bgStyle === "light" || isComingSoon) {
                return (
                  <div
                    key={item.slug}
                    className={`bg-surface rounded-3xl p-6 text-neutral-900 border border-border-dark flex items-center justify-between gap-6 ${
                      isComingSoon ? "opacity-75 cursor-not-allowed" : "cursor-pointer hover:scale-[1.005]"
                    } transition-all`}
                  >
                    <div className="space-y-3 text-left min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-black/5 text-[9px] font-mono font-bold tracking-wide uppercase text-neutral-900">
                          {item.category}
                        </span>
                        {isComingSoon && (
                          <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-[9px] font-mono font-bold tracking-wide uppercase text-amber-600 animate-pulse">
                            Coming Soon
                          </span>
                        )}
                      </div>
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight leading-none uppercase text-neutral-900 truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed truncate">
                        {item.description}
                      </p>
                      <div className="flex items-center gap-3 pt-2 text-[10px] font-mono text-muted font-bold uppercase">
                        <span>{formatDuration(item.duration)}</span>
                        <span>•</span>
                        <span>{isComingSoon ? "0" : item.questions} Questions</span>
                        <span>•</span>
                        <span>{item.difficulty}</span>
                      </div>
                    </div>
                    
                    {isComingSoon ? (
                      <span className="px-3 py-1.5 rounded-xl border border-border-dark text-[10px] font-mono font-bold text-muted uppercase shrink-0">
                        Pending
                      </span>
                    ) : (
                      <Link
                        href={`/assessment/${item.slug}`}
                        className="w-12 h-12 bg-card border border-border-dark rounded-2xl flex items-center justify-center text-neutral-900 hover:text-accent hover:border-accent/40 shrink-0 transition-colors"
                      >
                        <ArrowRight size={20} weight="bold" />
                      </Link>
                    )}
                  </div>
                );
              }

              // Default Dark layout card style
              return (
                <Link
                  href={`/assessment/${item.slug}`}
                  key={item.slug}
                  className="bg-card border border-border-dark rounded-3xl p-6 flex items-center justify-between gap-6 cursor-pointer hover:border-accent/40 hover:scale-[1.005] transition-all"
                >
                  <div className="space-y-3 text-left min-w-0">
                    <span className="px-2 py-0.5 rounded bg-surface border border-border-dark text-accent text-[9px] font-mono font-bold tracking-wide uppercase">
                      {item.category}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl tracking-tight leading-none text-neutral-900 uppercase truncate">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed truncate">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-3 pt-2 text-[10px] font-mono text-muted font-bold uppercase">
                      <span>{formatDuration(item.duration)}</span>
                      <span>•</span>
                      <span>{item.questions} Questions</span>
                      <span>•</span>
                      <span>{item.difficulty}</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-surface border border-border-dark rounded-2xl flex items-center justify-center text-accent shrink-0">
                    {getIcon(item.slug)}
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredItems.length === 0 && (
          <div className="text-center py-16 space-y-3 bg-card border border-border-dark rounded-3xl max-w-2xl mx-auto">
            <span className="text-3xl block">🔍</span>
            <h4 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">
              No Programs Match Filters
            </h4>
            <p className="text-xs text-muted max-w-xs mx-auto">
              We couldn&apos;t find any published evaluations matching your exact keywords. Try modifying your search query.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
