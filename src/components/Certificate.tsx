"use client";

import React from "react";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  Trophy,
  ChartBar,
  CheckCircle,
} from "@phosphor-icons/react";

interface CertificateProps {
  candidateName: string;
  assessmentTitle: string;
  certificateNumber: string;
  score: number;
  grade: string;
  elapsedMinutes: number;
  level: string;
  issueDate: Date | string;
  result?: string;
  qrCodeBase64?: string;
}

export default function Certificate({
  candidateName,
  assessmentTitle,
  certificateNumber,
  score,
  grade,
  elapsedMinutes,
  level,
  issueDate,
  result = "Passed",
  qrCodeBase64
}: CertificateProps) {
  // Format Date (e.g. 06 AUG 2026)
  const formattedDate = new Date(issueDate)
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();

  // QR code URL pointing to verification page
  const verifyUrl = `https://yuktilabskills.vercel.app/verify?id=${certificateNumber}`;
  const qrUrl = qrCodeBase64 || `https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=${encodeURIComponent(verifyUrl)}&format=png&color=1a1a1a&bgcolor=ffffff`;

  return (
    <>
      {/* Import cursive font for the signature */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
      ` }} />

      <div
        id="printable-certificate"
        className="bg-white border border-neutral-200 rounded-3xl shadow-2xl flex flex-row items-stretch overflow-hidden shrink-0 select-none text-left"
        style={{
          width: "960px",
          height: "540px",
          transform: "scale(var(--cert-scale))",
          transformOrigin: "center center",
          printColorAdjust: "exact",
          WebkitPrintColorAdjust: "exact"
        }}
      >
        {/* LEFT ORANGE COLUMN */}
        <div
          className="w-15 flex flex-col items-center justify-center py-5 text-white relative shrink-0"
          style={{ backgroundColor: "#FF4C00", printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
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
        <div className="flex-1 px-8 py-8 sm:px-12 sm:py-10 relative flex flex-col justify-between">
          {/* Background flask watermark */}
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
          <div className="flex justify-between items-end flex-wrap gap-2 border-b border-neutral-100 pb-3">
            {/* Logo + Tagline stacked tightly */}
            <div className="flex flex-col justify-start items-start">
              <div className="relative overflow-hidden" style={{ width: "300px", height: "80px", marginLeft: "-29px", marginTop: "4px", marginBottom: "-2px", zIndex: 1 }}>
                <Image
                  src="/full-logo.png"
                  alt="YuktiLabs Logo"
                  fill
                  sizes="300px"
                  className="object-contain object-left"
                  priority
                />
              </div>
              <div className="text-[7px] font-mono font-bold tracking-[0.18em] text-neutral-500 uppercase" style={{ paddingLeft: "2px", marginTop: "2px" }}>
                PROVE <span className="text-[#FF4C00]">•</span> EARN <span className="text-[#FF4C00]">•</span> ACHIEVE
              </div>
            </div>

            {/* Certificate ID */}
            <div className="text-right space-y-1 font-mono">
              <div className="text-[8px] font-bold text-neutral-400 uppercase tracking-widest">CERTIFICATE ID</div>
              <div className="text-[11px] font-black text-neutral-900 border-b-2 border-[#FF4C00] pb-0.5 inline-block">
                {certificateNumber}
              </div>
            </div>
          </div>

          {/* ── RECIPIENT ── */}
          <div className="text-left space-y-1.5">
            <span className="text-[9px] font-mono font-bold tracking-[0.25em] text-neutral-400 uppercase block">
              PRESENTED TO
            </span>
            <h1 className="font-heading font-black text-3xl text-neutral-900 uppercase tracking-tight leading-none">
              {candidateName}
            </h1>

            {/* Description — 3 lines */}
            <div className="space-y-0.5">
              <p className="text-[11px] text-neutral-500 font-medium">
                for successfully demonstrating professional competency in
              </p>
              <p className="text-base font-extrabold text-[#FF4C00] leading-snug">
                {assessmentTitle}
              </p>
              <p className="text-[11px] text-neutral-500 font-medium">
                by passing YuktiLabs&apos; timed skill assessment.
              </p>
            </div>
          </div>

          {/* ── METRICS ── */}
          <div className="grid grid-cols-5 border border-neutral-100 rounded-2xl overflow-hidden text-center bg-neutral-50/60">
            {[
              { icon: <ChartBar size={18} className="text-[#FF4C00] mx-auto" />, label: "SCORE", value: `${score}%`, border: true },
              { icon: <Trophy size={18} className="text-[#FF4C00] mx-auto" />, label: "GRADE", value: grade, border: true },
              { icon: <Clock size={18} className="text-[#FF4C00] mx-auto" />, label: "TIME TAKEN", value: `${elapsedMinutes} Mins`, border: true },
              { icon: <ShieldCheck size={18} className="text-[#FF4C00] mx-auto" />, label: "LEVEL", value: level, border: true },
              { icon: <CheckCircle size={18} className="text-green-500 mx-auto" />, label: "RESULT", value: result, valueClass: "text-green-600", border: false },
            ].map(({ icon, label, value, border, valueClass }) => (
              <div
                key={label}
                className={`py-3 px-2 space-y-1 ${border ? "border-r border-neutral-100" : ""}`}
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
                  <span className="text-[#FF4C00] font-bold">yuktilabs.vercel.app/verify</span> to verify the authenticity of this certificate.
                </p>
              </div>
            </div>

            {/* Issue Date */}
            <div className="space-y-1 text-center">
              <div className="text-[8px] font-mono font-bold text-neutral-400 uppercase tracking-widest">ISSUE DATE</div>
              <div className="text-sm font-black text-neutral-900">{formattedDate}</div>
            </div>

            {/* Signature + Authority */}
            <div className="space-y-0 text-right shrink-0">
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
              <div className="border-t-2 border-[#FF4C00] pt-1.5 min-w-50">
                <div className="text-[10px] font-mono font-black text-neutral-900 uppercase tracking-wider">YuktiLabs Certification Authority</div>
                <div className="text-[8px] text-neutral-400 font-semibold uppercase tracking-wider">Digitally Issued</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
