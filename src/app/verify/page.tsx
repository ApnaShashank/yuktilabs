"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { verifyCertificateAction } from "@/app/actions/assessment";
import { motion } from "framer-motion";
import { ShieldCheck, ShieldWarning, MagnifyingGlass, Spinner, ArrowLeft } from "@phosphor-icons/react";
import Certificate from "@/components/Certificate";

function VerifySearchContent() {
  const searchParams = useSearchParams();
  const queryId = searchParams.get("id");

  const [certId, setCertId] = useState("");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    function handleResize() {
      const screenWidth = window.innerWidth;
      const availableWidth = Math.min(500, screenWidth - 64);
      const computedScale = Math.min(0.55, Math.max(0.2, availableWidth / 960));
      setScale(computedScale);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (queryId) {
      setCertId(queryId);
      triggerVerify(queryId);
    }
  }, [queryId]);

  const triggerVerify = async (id: string) => {
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const data = await verifyCertificateAction(id);
      if (!data) {
        setError("No certificate found matching this unique identifier. Please verify the ID.");
      } else {
        setResult(data);
      }
    } catch (err) {
      setError("An unexpected error occurred during verification query.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (certId.trim()) {
      triggerVerify(certId.trim());
    }
  };

  return (
    <div className="w-full max-w-xl bg-card border border-border-dark rounded-3xl p-6 sm:p-10 relative z-10 shadow-xl space-y-8">
      
      {/* Brand Header */}
      <div className="flex flex-col items-center text-center space-y-4">
        <a href="/" className="relative flex items-center h-16 w-36 overflow-hidden">
          <img
            src="/full-logo.png"
            alt="YuktiLabs Logo"
            className="absolute left-0 top-1/2 -translate-y-1/2 scale-[1.2] w-full object-contain"
          />
        </a>
        <div>
          <h2 className="font-heading font-extrabold text-2xl text-neutral-900 uppercase">
            Credential Verification
          </h2>
          <p className="text-xs text-muted">
            Check the validity and integrity of any official candidate certificate.
          </p>
        </div>
      </div>

      {/* Input query form */}
      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        <div className="space-y-1.5">
          <label className="text-xs font-mono font-bold uppercase text-muted" htmlFor="certId">
            Certificate Number
          </label>
          <div className="relative flex items-center">
            <input
              id="certId"
              type="text"
              value={certId}
              onChange={(e) => setCertId(e.target.value)}
              placeholder="e.g. YUKTI-2026-X83N1A"
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-900 font-mono text-sm focus:outline-none focus:border-accent"
            />
            <MagnifyingGlass size={18} className="absolute left-3.5 text-muted" />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-2xl bg-accent text-white font-extrabold text-sm hover:bg-accent-hover transition-colors flex items-center justify-center gap-2 uppercase tracking-wide cursor-pointer shadow-glow-sm"
        >
          {loading ? (
            <Spinner size={16} className="animate-spin text-white" />
          ) : (
            <span>Verify Credential</span>
          )}
        </button>
      </form>

      {/* Result presentation block */}
      {loading && (
        <div className="py-6 flex justify-center">
          <Spinner size={24} className="animate-spin text-accent" />
        </div>
      )}

      {error && !loading && (
        <div className="p-5 rounded-2xl bg-danger/10 border border-danger/20 text-left flex gap-3 animate-in fade-in duration-200">
          <ShieldWarning size={24} className="text-danger shrink-0 mt-0.5" />
          <div>
            <h5 className="font-bold text-sm text-neutral-900 uppercase">Verification Failed</h5>
            <p className="text-xs text-neutral-700 leading-relaxed mt-1">{error}</p>
          </div>
        </div>
      )}

      {result && !loading && (
        <div className="space-y-6 w-full">
          <style dangerouslySetInnerHTML={{ __html: `
            .cert-scaler-wrapper {
              width: 100%;
              display: flex;
              align-items: center;
              justify-content: center;
              overflow: hidden;
            }
          ` }} />

          <div className="p-6 rounded-2xl bg-success/5 border border-success/30 text-left space-y-4 animate-in fade-in duration-200">
            <div className="flex gap-2.5 items-center text-success border-b border-success/20 pb-3">
              <ShieldCheck size={24} weight="fill" />
              <h5 className="font-mono text-xs font-bold uppercase tracking-wider">
                VALID YUKTILABS CREDENTIAL
              </h5>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-medium">
              <div>
                <span className="text-[9px] font-mono text-muted uppercase font-bold">Candidate</span>
                <p className="text-neutral-950 font-bold uppercase mt-0.5">{result.candidateName}</p>
              </div>
              <div>
                <span className="text-[9px] font-mono text-muted uppercase font-bold">Evaluation</span>
                <p className="text-neutral-950 font-bold uppercase mt-0.5">{result.assessmentTitle}</p>
              </div>
              <div>
                <span className="text-[9px] font-mono text-muted uppercase font-bold">Issue Date</span>
                <p className="text-neutral-950 mt-0.5">
                  {new Date(result.issueDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <span className="text-[9px] font-mono text-muted uppercase font-bold">Score / Grade</span>
                <p className="text-neutral-950 font-bold mt-0.5">
                  {result.score}% ({result.grade})
                </p>
              </div>
            </div>
          </div>

          {/* Certificate Visual Preview */}
          <div className="space-y-2">
            <span className="text-[9px] font-mono text-muted uppercase font-bold block pl-1">
              Visual Preview
            </span>
            <div 
              className="cert-scaler-wrapper rounded-2xl overflow-hidden border border-border-dark bg-[#0F0F11] p-1.5 shadow-inner"
              style={{
                "--cert-scale": scale,
                height: `${540 * scale}px`
              } as any}
            >
              <Certificate
                candidateName={result.candidateName}
                assessmentTitle={result.assessmentTitle}
                certificateNumber={result.certificateNumber}
                score={result.score}
                grade={result.grade}
                elapsedMinutes={result.elapsedMinutes}
                level={result.level}
                issueDate={result.issueDate}
                qrCodeBase64={result.qrCodeBase64}
              />
            </div>
          </div>
        </div>
      )}

      <div className="text-center pt-2">
        <a
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline uppercase"
        >
          <ArrowLeft size={14} /> Back to Home
        </a>
      </div>

    </div>
  );
}

export default function VerificationPage() {
  return (
    <main className="min-h-screen bg-dark bg-grid-pattern flex flex-col items-center justify-center p-4 relative text-left">
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/5 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/5 rounded-full blur-[100px]"></div>
      </div>

      <Suspense
        fallback={
          <div className="w-full max-w-xl bg-card border border-border-dark rounded-3xl p-10 flex items-center justify-center">
            <Spinner size={32} className="animate-spin text-accent" />
          </div>
        }
      >
        <VerifySearchContent />
      </Suspense>
    </main>
  );
}
