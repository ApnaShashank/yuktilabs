"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowRight,
  MagnifyingGlass,
} from "@phosphor-icons/react";
import Link from "next/link";
import { getAssessmentsAction } from "@/app/actions/assessment";

interface AssessmentRecord {
  slug: string;
  title: string;
  name?: string;
  skill?: string;
  category: string;
  level: string;
  difficulty: string;
  duration: number;
  durationMinutes: number;
  questions: number;
  comingSoon?: boolean;
  published?: boolean;
  description: string;
  mcqRequired: number;
  writtenRequired: number;
}

const getLevelBadge = (level: string) => {
  const lvl = level.toLowerCase();
  if (lvl === "beginner") {
    return (
      <span className="px-2 py-0.5 rounded border border-neutral-200 bg-neutral-50 text-[9px] font-mono font-bold tracking-wide uppercase text-neutral-500">
        Beginner
      </span>
    );
  } else if (lvl === "intermediate") {
    return (
      <span className="px-2 py-0.5 rounded border border-accent/20 bg-accent/5 text-[9px] font-mono font-bold tracking-wide uppercase text-accent">
        Intermediate
      </span>
    );
  } else {
    return (
      <span className="px-2 py-0.5 rounded bg-accent text-[9px] font-mono font-bold tracking-wide uppercase text-white shadow-sm">
        Advanced
      </span>
    );
  }
};

interface AssessmentsGridProps {
  isLandingPage?: boolean;
}

export default function AssessmentsGrid({ isLandingPage = false }: AssessmentsGridProps) {
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("ALL PROGRAMS");
  const [activeLevel, setActiveLevel] = useState<string>("All Levels");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAssessmentsAction();
        // Users should only see published assessments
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

  const categoriesList = [
    "ALL PROGRAMS",
    "LANGUAGES & WEB",
    "FRONTEND & UI",
    "BACKEND & RUNTIME",
    "AI & DATA",
    "SECURITY & TOOLS"
  ];

  const levelsList = [
    "All Levels",
    "Beginner",
    "Intermediate",
    "Advanced"
  ];

  const CURATED_SLUGS = [
    "beginner-html-skills",
    "advanced-javascript-skills",
    "intermediate-python-skills",
    "advanced-react-skills",
    "beginner-cybersecurity-skills",
    "advanced-artificial-intelligence-skills"
  ];

  // Combined filtering logic
  const filteredItems = assessments.filter((item) => {
    if (isLandingPage) {
      return CURATED_SLUGS.includes(item.slug);
    }

    // 1. Category Filter
    const matchesCategory = activeCategory === "ALL PROGRAMS" || item.category.toUpperCase() === activeCategory;

    // 2. Level Filter
    const matchesLevel = activeLevel === "All Levels" || item.difficulty.toLowerCase() === activeLevel.toLowerCase();

    // 3. Search Filter
    const query = searchQuery.toLowerCase().trim();
    let matchesSearch = true;
    if (query) {
      const titleMatch = item.title.toLowerCase().includes(query);
      const nameMatch = (item.name || "").toLowerCase().includes(query);
      const skillMatch = (item.skill || "").toLowerCase().includes(query);
      const categoryMatch = item.category.toLowerCase().includes(query);
      const levelMatch = item.difficulty.toLowerCase().includes(query);
      
      const words = query.split(/\s+/).filter(Boolean);
      const matchAllWords = words.every(word => 
        item.title.toLowerCase().includes(word) ||
        item.description.toLowerCase().includes(word) ||
        (item.skill || "").toLowerCase().includes(word)
      );

      matchesSearch = titleMatch || nameMatch || skillMatch || categoryMatch || levelMatch || matchAllWords;
    }

    return matchesCategory && matchesLevel && matchesSearch;
  });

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
        {!isLandingPage && (
          <div className="flex flex-col gap-6 max-w-6xl mx-auto bg-card border border-border-dark p-6 rounded-3xl">
            {/* Category Tabs Selectors */}
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-mono font-bold text-muted uppercase text-left">Filter by Category</span>
              <div className="flex flex-wrap gap-2 overflow-x-auto pb-1">
                {categoriesList.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-[10px] font-mono font-bold uppercase border transition-all cursor-pointer whitespace-nowrap ${
                      activeCategory === category
                        ? "bg-accent border-accent text-white"
                        : "bg-surface border-border-dark text-muted hover:border-accent/40"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 pt-4 border-t border-border-dark/60">
              {/* Level Selector */}
              <div className="flex flex-col gap-2 text-left">
                <span className="text-[10px] font-mono font-bold text-muted uppercase">Select Level</span>
                <div className="flex flex-wrap gap-2">
                  {levelsList.map((level) => (
                    <button
                      key={level}
                      onClick={() => setActiveLevel(level)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeLevel === level
                          ? "bg-accent text-white"
                          : "bg-surface border border-border-dark text-muted hover:border-accent/40"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Box */}
              <div className="flex flex-col gap-2 text-left w-full md:w-72">
                <span className="text-[10px] font-mono font-bold text-muted uppercase">Search catalog</span>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search certificate, skill, category..."
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl bg-surface border border-border-dark text-neutral-900 focus:outline-none focus:border-accent font-medium transition-all"
                  />
                  <MagnifyingGlass size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                </div>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          /* Shimmer Loading State */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-card border border-border-dark rounded-3xl p-6 h-48 animate-pulse space-y-4">
                <div className="flex justify-between">
                  <div className="h-4 w-20 bg-surface rounded" />
                  <div className="h-4 w-16 bg-surface rounded" />
                </div>
                <div className="h-6 w-3/4 bg-surface rounded" />
                <div className="h-4 w-full bg-surface rounded" />
                <div className="h-4 w-1/2 bg-surface rounded" />
              </div>
            ))}
          </div>
        ) : (
          /* 2-Column Grid Layout of Certificate Program Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {filteredItems.map((item) => {
              const isComingSoon = item.comingSoon;

              return (
                <div
                  key={item.slug}
                  className="bg-card border border-border-dark rounded-3xl p-6 text-neutral-900 flex flex-col justify-between gap-6 transition-all hover:scale-[1.002] hover:border-accent/40 text-left"
                >
                  <div className="space-y-4">
                    {/* Header: Skill & Level Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-surface border border-border-dark text-[9px] font-mono font-bold tracking-wide uppercase text-neutral-600">
                        {item.skill || item.category}
                      </span>
                      {getLevelBadge(item.level || item.difficulty)}
                    </div>
                    
                    {/* Title & Desc */}
                    <div className="space-y-2">
                      <h3 className="font-heading font-extrabold text-lg sm:text-xl tracking-tight leading-snug uppercase text-neutral-900">
                        {item.title || item.name}
                      </h3>
                      <p className="text-xs text-muted leading-relaxed font-medium">
                        {item.description}
                      </p>
                    </div>

                    {/* Question structure & duration metadata */}
                    <div className="flex items-center gap-3 pt-2 text-[10px] font-mono text-muted font-bold uppercase border-t border-border-dark/60">
                      <span>{item.mcqRequired} MCQ</span>
                      <span>•</span>
                      <span>{item.writtenRequired} Written</span>
                      <span>•</span>
                      <span>{item.durationMinutes} Min</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2">
                    {isComingSoon ? (
                      <>
                        <span className="text-[10px] font-mono text-amber-600 font-bold uppercase bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-xl">
                          Coming Soon
                        </span>
                        <button
                          disabled
                          className="px-4 py-2 rounded-xl bg-neutral-100 border border-border-dark text-[10px] font-mono font-bold text-muted uppercase cursor-not-allowed"
                        >
                          Coming Soon
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="text-[10px] font-mono text-success font-bold uppercase bg-success/10 border border-success/20 px-2.5 py-1 rounded-xl">
                          Ready
                        </span>
                        <Link
                          href={`/assessment/${item.slug}`}
                          className="px-4 py-2 rounded-xl bg-accent text-white font-bold text-xs hover:bg-accent-hover transition-colors flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Start Assessment</span>
                          <ArrowRight size={12} weight="bold" />
                        </Link>
                      </>
                    )}
                  </div>
                </div>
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
              We couldn&apos;t find any published evaluations matching your exact keywords. Try modifying your filters or search query.
            </p>
          </div>
        )}

        {isLandingPage && (
          <div className="flex justify-center pt-8">
            <Link
              href="/dashboard/assessments"
              className="px-8 py-3.5 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors shadow-md uppercase font-mono tracking-wider"
            >
              Explore All Certificates
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
