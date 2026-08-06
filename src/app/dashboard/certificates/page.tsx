import React from "react";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import Link from "next/link";
import { Certificate, Calendar, Trophy, ArrowRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

export const metadata = {
  title: "Your Certificates — YuktiLabs",
  description: "View and share your officially verified cryptographic credentials earned on YuktiLabs.",
};

export default async function CertificatesListPage() {
  const session = await getSession();
  if (!session) return null;

  const { db } = await connectToDatabase();
  const certificates = await db
    .collection("certificates")
    .find({ userId: session.userId })
    .toArray();

  return (
    <div className="space-y-8 max-w-6xl mx-auto text-left">
      
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="font-heading font-extrabold text-3xl text-neutral-900 uppercase">
          Your Certificates
        </h2>
        <p className="text-sm text-muted">
          Access and share your officially verified cryptographic credentials.
        </p>
      </div>

      {certificates.length === 0 ? (
        /* Empty State */
        <div className="text-center py-20 space-y-6 bg-card border border-border-dark rounded-3xl max-w-2xl mx-auto">
          <div className="w-20 h-20 bg-accent/5 rounded-3xl flex items-center justify-center text-accent mx-auto border border-accent/15">
            <Certificate size={40} />
          </div>
          <div className="space-y-2">
            <h4 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">
              No Certificates Yet
            </h4>
            <p className="text-xs text-muted max-w-sm mx-auto leading-relaxed">
              You haven't completed any skill evaluations yet. Pass any timed assessment to instantly receive your verified credentials.
            </p>
          </div>
          <Link
            href="/dashboard/assessments"
            className="inline-flex px-6 py-3 rounded-2xl bg-accent text-white font-extrabold text-xs hover:bg-accent-hover transition-colors uppercase tracking-wider shadow-glow-sm"
          >
            Explore Assessments
          </Link>
        </div>
      ) : (
        /* Certificates Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => {
            const dateStr = new Date(cert.issueDate).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            });
            return (
              <div
                key={cert.certificateNumber}
                className="bg-card border border-border-dark rounded-3xl p-6 flex flex-col justify-between hover:border-accent/40 hover:scale-[1.005] transition-all relative group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-success/15 border border-success/20 text-[9px] font-mono font-bold tracking-wide uppercase text-success flex items-center gap-1">
                      <ShieldCheck size={12} weight="fill" /> Verified
                    </span>
                    <span className="text-[10px] font-mono text-muted">{cert.certificateNumber}</span>
                  </div>

                  <h3 className="font-heading font-extrabold text-xl text-neutral-900 uppercase">
                    {cert.assessmentTitle}
                  </h3>

                  <div className="flex items-center gap-4 text-[10px] font-mono text-muted uppercase font-bold pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {dateStr}
                    </span>
                    <span className="flex items-center gap-1">
                      <Trophy size={12} /> Score: {cert.score}% ({cert.grade})
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border-dark flex justify-end">
                  <Link
                    href={`/certificate/${cert.certificateNumber}`}
                    className="px-4 py-2.5 rounded-xl bg-surface border border-border-dark text-neutral-900 font-extrabold text-xs hover:border-accent hover:bg-card hover:text-accent transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>View Credentials</span>
                    <ArrowRight size={12} weight="bold" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
