import React from "react";
import { globalSearchAction } from "@/app/actions/admin";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Trophy, Tag, User, Certificate } from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Search Results — YuktiLabs",
  description: "Instant search results for certificates, assessments, and users on YuktiLabs.",
};

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q || "";
  const results = await globalSearchAction(query);

  const totalResults =
    results.assessments.length +
    results.certificates.length +
    results.categories.length +
    results.leaderboard.length +
    results.users.length;

  return (
    <div className="space-y-8 max-w-5xl mx-auto text-left">
      <div className="space-y-2">
        <h2 className="font-heading font-extrabold text-3xl text-neutral-900 uppercase">Search Results</h2>
        <p className="text-xs text-muted">
          Showing {totalResults} matches for &quot;<span className="text-neutral-900 font-bold">{query}</span>&quot;
        </p>
      </div>

      <div className="space-y-6">
        {/* SECTION: Assessments */}
        {results.assessments.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-muted uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-accent" />
              <span>Assessments & Certificates ({results.assessments.length})</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.assessments.map((item: any) => (
                <Link
                  href={`/assessment/${item.slug}`}
                  key={item.slug}
                  className="bg-card border border-border-dark p-5 rounded-2xl flex items-center justify-between hover:border-accent/40 transition-colors"
                >
                  <div>
                    <h4 className="font-bold text-neutral-900 uppercase text-sm">{item.title}</h4>
                    <p className="text-xs text-muted mt-1 truncate max-w-xs">{item.description}</p>
                  </div>
                  <ArrowRight size={16} className="text-accent" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: Earned Certificates */}
        {results.certificates.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Certificate size={14} className="text-success" />
              <span>Earned Certificates ({results.certificates.length})</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.certificates.map((cert: any) => (
                <div
                  key={cert.certificateNumber}
                  className="bg-card border border-border-dark p-5 rounded-2xl flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-bold text-neutral-900 uppercase text-sm">{cert.candidateName}</h4>
                    <p className="text-[10px] text-muted">{cert.assessmentTitle}</p>
                  </div>
                  <span className="font-mono text-[9px] font-bold text-neutral-600 bg-surface border border-border-dark px-2.5 py-1 rounded-xl">
                    {cert.certificateNumber}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: Leaderboard */}
        {results.leaderboard.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-muted uppercase tracking-wider flex items-center gap-1.5">
              <Trophy size={14} className="text-accent" />
              <span>Leaderboard Competitors ({results.leaderboard.length})</span>
            </h3>
            <div className="bg-card border border-border-dark rounded-2xl overflow-hidden divide-y divide-border-dark max-w-xl">
              {results.leaderboard.map((user: any) => (
                <div key={user._id} className="p-4 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img src={user.profile?.avatarUrl} alt="" className="w-8 h-8 rounded-lg object-cover" />
                    <span className="font-bold text-neutral-900">{user.name}</span>
                  </div>
                  <span className="font-mono font-bold text-accent">{user.profile?.xp || 0} XP</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION: Users (Admin Only) */}
        {results.isAdmin && results.users.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-muted uppercase tracking-wider flex items-center gap-1.5">
              <User size={14} className="text-purple-600" />
              <span>Users Administration ({results.users.length})</span>
            </h3>
            <div className="bg-card border border-border-dark rounded-2xl overflow-hidden divide-y divide-border-dark max-w-xl">
              {results.users.map((user: any) => (
                <div key={user._id} className="p-4 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-neutral-900">{user.name}</p>
                    <p className="text-[10px] font-mono text-muted">{user.email}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-700 font-mono text-[9px] font-bold uppercase">
                    {user.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {totalResults === 0 && (
          <div className="text-center py-16 space-y-3 bg-card border border-border-dark rounded-3xl max-w-xl mx-auto">
            <span className="text-3xl block">🔍</span>
            <h4 className="font-heading font-extrabold text-lg text-neutral-900 uppercase">No Matches Found</h4>
            <p className="text-xs text-muted max-w-xs mx-auto">
              We couldn&apos;t find any records matching &quot;{query}&quot;. Try adjusting your keywords.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
