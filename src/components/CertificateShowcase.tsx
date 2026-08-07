"use client";

import React, { useState, useEffect } from "react";
import {
  Certificate,
  ShieldCheck,
  DownloadSimple,
} from "@phosphor-icons/react";
import CertificateComponent from "@/components/Certificate";

interface CertificateShowcaseProps {
  onOpenVerifyModal: () => void;
}

export default function CertificateShowcase({ onOpenVerifyModal }: CertificateShowcaseProps) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    function handleResize() {
      const screenWidth = window.innerWidth;
      const availableWidth = screenWidth - 32;
      const computedScale = Math.min(1, Math.max(0.3, availableWidth / 960));
      setScale(computedScale);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Mock verification QR code
  const verifyUrl = "https://yuktilabs.vercel.app/verify?id=YUKTI-2026-PREVIEW-001";

  return (
    <section id="certificates" className="py-24 bg-surface border-t border-border-dark">
      {/* Google font import for Dancing Script cursive signature */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
        .cert-scaler-wrapper {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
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

        {/* Certificate Card Container for Dynamic Auto-Scaling on Mobile */}
        <div 
          className="cert-scaler-wrapper"
          style={{
            "--cert-scale": scale,
            height: `${540 * scale}px`
          } as any}
        >
          <CertificateComponent
            candidateName="YOUR NAME"
            assessmentTitle="HTML & CSS Specialist Certificate"
            certificateNumber="YUKTI-2026-PREVIEW-001"
            score={94}
            grade="A+"
            elapsedMinutes={8}
            level="All Levels"
            issueDate="2026-08-07"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenVerifyModal}
            className="px-6 py-3 rounded-2xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-all flex items-center gap-2"
          >
            <ShieldCheck size={18} /> Test Certificate Lookup Modal
          </button>
          <a
            href={verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-2xl bg-surface border border-border-bright text-neutral-900 font-bold text-sm hover:bg-card transition-all flex items-center gap-2"
          >
            <DownloadSimple size={18} /> View Sample Verification Page
          </a>
        </div>

      </div>
    </section>
  );
}
