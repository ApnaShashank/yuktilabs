"use client";

import React from "react";
import {
  Certificate,
  ShieldCheck,
  DownloadSimple,
  ChartBar,
  Trophy,
  Clock,
  CheckCircle,
} from "@phosphor-icons/react";
import Image from "next/image";

interface CertificateShowcaseProps {
  onOpenVerifyModal: () => void;
}

export default function CertificateShowcase({ onOpenVerifyModal }: CertificateShowcaseProps) {
  // Mock verification QR code
  const verifyUrl = "https://yuktilabs.vercel.app/verify?id=YUKTI-2026-PREVIEW-001";
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=${encodeURIComponent(verifyUrl)}&format=png&color=1a1a1a&bgcolor=ffffff`;

  return (
    <section id="certificates" className="py-24 bg-surface border-t border-border-dark">
      {/* Google font import for Dancing Script cursive signature */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
        .cert-scaler-wrapper {
          --cert-scale: clamp(0.3, calc((100vw - 32px) / 960), 1);
          width: 100%;
          height: calc(540px * var(--cert-scale));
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
        <div className="cert-scaler-wrapper">
          <div
            className="bg-white border border-neutral-200 rounded-3xl shadow-2xl flex flex-row items-stretch overflow-hidden shrink-0 text-left relative"
            style={{
              width: "960px",
              height: "540px",
              transform: "scale(var(--cert-scale))",
              transformOrigin: "center center",
            }}
          >
            {/* LEFT ORANGE COLUMN */}
            <div
              className="w-15 flex flex-col items-center justify-center py-5 text-white relative shrink-0"
              style={{ backgroundColor: "#FF4C00" }}
            >
              <div className="absolute inset-2 border border-white/20 rounded-md pointer-events-none" />
              <div
                className="font-heading font-black tracking-[0.22em] text-[10px] uppercase text-center whitespace-nowrap"
                style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
              >
                CERTIFICATE OF SKILL ACHIEVEMENT
              </div>
            </div>

            {/* MAIN CERTIFICATE BODY */}
            <div className="flex-1 px-12 py-10 relative flex flex-col gap-8">
              
              {/* Background watermark flask */}
              <div className="absolute right-12 top-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.035] text-neutral-900">
                <svg width="240" height="240" viewBox="0 0 256 256" fill="currentColor">
                  <path d="M220.24,185.34l-54.83-91.38V48h4a8,8,0,0,0,0-16h-84a8,8,0,0,0,0,16h4V94l-54.83,91.38A24,24,0,0,0,49.88,224H206.12a24,24,0,0,0,20.24-38.66ZM96,48h64V96H96ZM70.47,199l47.53-79.22V112h20v7.81L185.53,199a8,8,0,0,1-6.75,13H77.22A8,8,0,0,1,70.47,199Z" />
                </svg>
              </div>

              {/* Decorative dot grid — bottom right */}
              <div className="absolute bottom-4 right-4 pointer-events-none select-none opacity-10">
                <div className="grid grid-cols-6 gap-1.5">
                  {[...Array(30)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#FF4C00]" />
                  ))}
                </div>
              </div>

              {/* ── HEADER ── */}
              <div className="flex justify-between items-start flex-wrap gap-4 border-b border-neutral-100 pb-6">
                {/* Logo */}
                <div className="space-y-1 text-left">
                  <div className="h-16 flex items-center gap-1.5">
                    <Image
                      src="/only-logo.png"
                      alt="YuktiLabs Logo"
                      width={72}
                      height={72}
                      className="h-16 w-auto object-contain block -mr-2.5"
                      priority
                    />
                    <span
                      className="font-heading font-black uppercase tracking-tight text-neutral-900"
                      style={{ fontSize: "2.5rem", lineHeight: 1, marginLeft: "-4px" }}
                    >
                      Yukti<span className="text-[#FF4C00]">Labs</span>
                    </span>
                  </div>
                  <div className="text-[7px] font-mono font-bold tracking-[0.18em] text-neutral-500 uppercase mt-1 pl-1">
                    PROVE{" "}
                    <span className="text-[#FF4C00]">•</span>{" "}
                    EARN{" "}
                    <span className="text-[#FF4C00]">•</span>{" "}
                    ACHIEVE
                  </div>
                </div>

                {/* Certificate ID */}
                <div className="text-right space-y-1 font-mono">
                  <div className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest">CERTIFICATE ID</div>
                  <div className="text-[11px] font-black text-neutral-900 border-b-2 border-[#FF4C00] pb-0.5 inline-block">
                    YUKTI-2026-PREVIEW-001
                  </div>
                </div>
              </div>

              {/* ── RECIPIENT ── */}
              <div className="text-left space-y-3">
                <span className="text-[9px] font-mono font-bold tracking-[0.25em] text-neutral-400 uppercase block">
                  PRESENTED TO
                </span>
                <h1 className="font-heading font-black text-3xl sm:text-4xl text-neutral-900 uppercase tracking-tight leading-none">
                  YOUR NAME
                </h1>

                {/* Description — 3 lines */}
                <div className="space-y-0.5 pt-1">
                  <p className="text-[11px] text-neutral-500 font-medium">
                    for successfully demonstrating professional competency in
                  </p>
                  <p className="text-base font-extrabold text-[#FF4C00] leading-snug">
                    HTML & CSS Specialist Certificate
                  </p>
                  <p className="text-[11px] text-neutral-500 font-medium">
                    by passing YuktiLabs&apos; timed skill assessment.
                  </p>
                </div>
              </div>

              {/* ── METRICS ── */}
              <div className="grid grid-cols-5 border border-neutral-100 rounded-2xl overflow-hidden text-center bg-neutral-50/60">
                {[
                  { icon: <ChartBar size={20} className="text-[#FF4C00] mx-auto" />, label: "SCORE", value: "94%", border: true },
                  { icon: <Trophy size={20} className="text-[#FF4C00] mx-auto" />, label: "GRADE", value: "A+", border: true },
                  { icon: <Clock size={20} className="text-[#FF4C00] mx-auto" />, label: "TIME TAKEN", value: "8 Mins", border: true },
                  { icon: <ShieldCheck size={20} className="text-[#FF4C00] mx-auto" />, label: "LEVEL", value: "All Levels", border: true },
                  { icon: <CheckCircle size={20} className="text-green-500 mx-auto" />, label: "RESULT", value: "Passed", valueClass: "text-green-600", border: false },
                ].map(({ icon, label, value, border, valueClass }) => (
                  <div
                    key={label}
                    className={`py-4 px-2 space-y-1.5 ${border ? "border-r border-neutral-100" : ""}`}
                  >
                    {icon}
                    <div className="text-[8px] font-mono font-bold text-neutral-400 uppercase tracking-wider">{label}</div>
                    <div className={`text-sm font-black text-neutral-950 ${valueClass ?? ""}`}>{value}</div>
                  </div>
                ))}
              </div>

              {/* ── FOOTER ── */}
              <div className="flex flex-col sm:flex-row justify-between items-end gap-6 pt-4 border-t border-neutral-100">
                
                {/* QR + Verify text */}
                <div className="flex items-start gap-3 text-left">
                  <div className="shrink-0 w-20 h-20 rounded-xl overflow-hidden border border-neutral-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={qrUrl}
                      alt="Certificate QR Code"
                      width={80}
                      height={80}
                      className="w-20 h-20 object-cover"
                    />
                  </div>
                  <div className="space-y-1 pt-1">
                    <div className="text-[9px] font-mono font-bold text-[#FF4C00] uppercase tracking-wider">VERIFY CERTIFICATE</div>
                    <p className="text-[8px] text-neutral-500 max-w-40 leading-relaxed font-semibold">
                      Scan the QR code or visit{" "}
                      <span className="text-[#FF4C00] font-bold">yuktilabs.vercel.app/verify</span>{" "}
                      to verify the authenticity of this certificate.
                    </p>
                  </div>
                </div>

                {/* Issue Date */}
                <div className="space-y-1 text-center">
                  <div className="text-[8px] font-mono font-bold text-neutral-400 uppercase tracking-widest">ISSUE DATE</div>
                  <div className="text-sm font-black text-neutral-900">07 AUG 2026</div>
                </div>

                {/* Signature + Authority */}
                <div className="space-y-0 text-right shrink-0">
                  {/* Cursive signature using Dancing Script */}
                  <div
                    style={{
                      fontFamily: "'Dancing Script', cursive",
                      fontSize: "2rem",
                      lineHeight: 1.1,
                      color: "#1a1a1a",
                      fontWeight: 700,
                      textAlign: "right",
                      paddingRight: "8px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    Shashank Gupta
                  </div>
                  <div className="border-t-2 border-[#FF4C00] pt-1.5 min-w-[200px]">
                    <div className="text-[10px] font-mono font-black text-neutral-900 uppercase tracking-wider">YuktiLabs Certification Authority</div>
                    <div className="text-[8px] text-neutral-400 font-semibold uppercase tracking-wider">Digitally Issued</div>
                  </div>
                </div>

              </div>

            </div>
          </div>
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
