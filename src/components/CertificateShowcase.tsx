"use client";

import React from "react";
import { Certificate, ShieldCheck, DownloadSimple } from "@phosphor-icons/react";

interface CertificateShowcaseProps {
  onOpenVerifyModal: () => void;
}

export default function CertificateShowcase({ onOpenVerifyModal }: CertificateShowcaseProps) {
  return (
    <section id="certificates" className="py-24 bg-surface border-t border-border-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest font-bold">
            <Certificate size={16} /> Tamper-Proof Credentials
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-neutral-900 tracking-tight">
            OFFICIAL SKILL CERTIFICATE
          </h2>
          <p className="text-muted text-base">
            Every YuktiLabs certificate is protected by SHA-256 cryptographic signatures and instantly shareable worldwide.
          </p>
        </div>

        {/* Certificate Card */}
        <div className="max-w-4xl mx-auto bg-dark p-8 sm:p-12 rounded-3xl border-2 border-border-bright shadow-2xl relative overflow-hidden group">
          {/* Decorative Border Corner Ornaments */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-accent"></div>
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-accent"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-accent"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-accent"></div>

          <div className="space-y-8 text-center relative z-10">
            <div className="flex items-center justify-between border-b border-border-dark pb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-accent text-white font-extrabold flex items-center justify-center text-sm">
                  Y
                </div>
                <span className="font-heading font-bold text-neutral-900 text-lg tracking-wider">
                  YUKTILABS CERTIFICATION
                </span>
              </div>
              <span className="text-xs font-mono text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/30 font-bold">
                VALID CERTIFICATE
              </span>
            </div>

            <div className="space-y-2 py-4">
              <p className="text-xs font-mono uppercase text-muted tracking-widest">
                This certifies that
              </p>
              <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-neutral-900 tracking-tight">
                ALEXANDER RIVERA
              </h3>
              <p className="text-xs text-muted">
                has successfully demonstrated mastery and passed the proctored assessment in
              </p>
              <h4 className="font-heading font-bold text-2xl sm:text-3xl text-accent pt-2">
                Senior Artificial Intelligence & Machine Learning Architect
              </h4>
            </div>

            <div className="pt-8 border-t border-border-dark grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-left">
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-muted uppercase block">Certificate ID</span>
                <span className="font-mono text-sm font-bold text-neutral-900">YUKTI-2026-8942-X</span>
              </div>

              <div className="space-y-1 sm:text-center">
                <span className="text-[10px] font-mono text-muted uppercase block">Date Issued</span>
                <span className="font-mono text-sm font-bold text-neutral-900">AUGUST 04, 2026</span>
              </div>

              <div className="flex items-center sm:justify-end gap-3">
                <div className="w-12 h-12 bg-white p-1 border border-border-dark rounded flex items-center justify-center">
                  <svg className="w-full h-full text-neutral-900" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm9-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm13-2h4v2h-4v-2zm-4 4h2v4h-2v-4zm4 0h4v4h-4v-4zm-4-4h2v2h-2v-2z" />
                  </svg>
                </div>
                <div className="text-xs">
                  <span className="text-[10px] font-mono text-muted block uppercase">Cryptographic Seal</span>
                  <span className="font-mono text-[11px] text-accent font-bold">SHA256: 9f8a...31b</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenVerifyModal}
            className="px-6 py-3 rounded-2xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-all flex items-center gap-2"
          >
            <ShieldCheck size={18} /> Test Certificate Lookup Modal
          </button>
          <button
            onClick={() => alert("Downloading sample PDF certificate...")}
            className="px-6 py-3 rounded-2xl bg-surface border border-border-bright text-neutral-900 font-bold text-sm hover:bg-card transition-all flex items-center gap-2"
          >
            <DownloadSimple size={18} /> Download Sample PDF
          </button>
        </div>

      </div>
    </section>
  );
}
