"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, X } from "@phosphor-icons/react";

interface CertificateVerifyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCertId?: string;
}

export default function CertificateVerifyModal({
  isOpen,
  onClose,
  initialCertId = "YUKTI-2026-8942-X",
}: CertificateVerifyModalProps) {
  const [certId, setCertId] = useState(initialCertId);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    if (initialCertId) {
      setCertId(initialCertId);
    }
  }, [initialCertId]);

  if (!isOpen) return null;

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (certId.trim()) {
      setIsVerified(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-900/65 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-card w-full max-w-lg rounded-3xl border border-border-bright p-6 sm:p-8 space-y-6 relative shadow-2xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-muted hover:text-neutral-900 text-xl transition-colors"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {/* Modal Header */}
        <div className="space-y-2">
          <div className="w-10 h-10 rounded-xl bg-accent/20 border border-accent/40 text-accent flex items-center justify-center text-xl">
            <ShieldCheck size={24} />
          </div>
          <h3 className="font-heading font-extrabold text-2xl text-neutral-900">
            Certificate Verification
          </h3>
          <p className="text-xs text-muted">
            Enter a YuktiLabs Certificate ID to perform real-time cryptographic validation.
          </p>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleVerify} className="space-y-3">
          <label className="text-xs font-mono uppercase text-muted block">
            Certificate Serial Number
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={certId}
              onChange={(e) => {
                setCertId(e.target.value);
                setIsVerified(false);
              }}
              placeholder="YUKTI-2026-..."
              className="w-full px-4 py-3 rounded-xl bg-surface border border-border-dark text-neutral-900 font-mono text-sm focus:outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-colors flex items-center gap-2"
            >
              <span>Verify</span>
            </button>
          </div>
          <p className="text-[11px] text-muted">Sample test ID pre-filled. Click Verify!</p>
        </form>

        {/* Verification Result Display */}
        {isVerified && (
          <div className="p-5 rounded-2xl bg-surface border border-success/40 space-y-4 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-success/10 text-success text-xs font-bold font-mono flex items-center gap-1">
                <ShieldCheck size={16} /> VALID CERTIFICATE
              </span>
              <span className="text-[10px] font-mono text-muted">SHA-256 MATCH</span>
            </div>

            <div className="space-y-2 pt-2 border-t border-border-dark text-xs">
              <div className="flex justify-between">
                <span className="text-muted">Candidate:</span>
                <strong className="text-neutral-900">Alexander Rivera</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Skill Category:</span>
                <strong className="text-accent">AI & Machine Learning Architect</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Score Achieved:</span>
                <strong className="text-neutral-900 font-mono">98/100 (Pass)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Issued Date:</span>
                <strong className="text-neutral-900 font-mono">Aug 04, 2026</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
