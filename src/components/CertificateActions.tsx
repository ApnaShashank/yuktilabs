"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Printer,
  DownloadSimple,
  Spinner,
  FilePdf,
  ShareNetwork,
  LinkSimple
} from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

interface CertificateActionsProps {
  certificateId: string;
}

export default function CertificateActions({ certificateId }: CertificateActionsProps) {
  const router = useRouter();
  const [exporting, setExporting] = useState<"png" | "jpg" | "pdf" | null>(null);
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const prepareContainer = () => {
    const el = document.getElementById("printable-certificate");
    if (!el) return null;
    
    // Capture the original inline styles
    const originalStyle = el.getAttribute("style") || "";
    
    // Normalize borders and shadows for high-quality flat export
    el.style.borderRadius = "0";
    el.style.boxShadow = "none";
    
    return { el, originalStyle };
  };

  const handleDownloadImage = async (format: "png" | "jpg") => {
    setExporting(format);
    try {
      // Ensure all custom fonts are completely loaded
      await document.fonts.ready;

      // Lazy load html-to-image functions
      const { toPng, toJpeg } = await import("html-to-image");
      
      const config = prepareContainer();
      if (!config) return;
      const { el, originalStyle } = config;

      let dataUrl = "";
      const filterSheets = (sheet: any) => {
        try {
          const rules = sheet.cssRules;
          return true;
        } catch {
          return false;
        }
      };

      if (format === "png") {
        dataUrl = await toPng(el, {
          pixelRatio: 4,      // Quad resolution for extreme sharpness
          cacheBust: true,
          skipFonts: false,
          styleSheetsFilter: filterSheets,
          backgroundColor: "#ffffff",
          width: el.scrollWidth,
          height: el.scrollHeight,
          style: {
            transform: "scale(1)",
            transformOrigin: "top left"
          }
        } as any);
      } else {
        dataUrl = await toJpeg(el, {
          pixelRatio: 4,
          cacheBust: true,
          skipFonts: false,
          styleSheetsFilter: filterSheets,
          quality: 0.95,
          backgroundColor: "#ffffff",
          width: el.scrollWidth,
          height: el.scrollHeight,
          style: {
            transform: "scale(1)",
            transformOrigin: "top left"
          }
        } as any);
      }

      // Restore inline layout styling
      el.setAttribute("style", originalStyle);

      // Trigger standard download
      const link = document.createElement("a");
      link.download = `YuktiLabs-Certificate-${certificateId}.${format}`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error(`[EXPORT] ${format.toUpperCase()} download failed:`, err);
    } finally {
      setExporting(null);
    }
  };

  const handleDownloadPDF = async () => {
    setExporting("pdf");
    try {
      await document.fonts.ready;

      const { toPng } = await import("html-to-image");
      const { jsPDF } = await import("jspdf");

      const config = prepareContainer();
      if (!config) return;
      const { el, originalStyle } = config;

      // Generate sharp image base for PDF placement
      const dataUrl = await toPng(el, {
        pixelRatio: 2.5,    // Optimum resolution for reasonable PDF file weight
        cacheBust: true,
        skipFonts: false,
        styleSheetsFilter: (sheet: any) => {
          try {
            const rules = sheet.cssRules;
            return true;
          } catch {
            return false;
          }
        },
        backgroundColor: "#ffffff",
        width: el.scrollWidth,
        height: el.scrollHeight,
        style: {
          transform: "scale(1)",
          transformOrigin: "top left"
        }
      } as any);

      el.setAttribute("style", originalStyle);

      // Create landscape A4 PDF document
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
      });

      // Fit standard landscape page bounds (A4 = 297mm x 210mm)
      pdf.addImage(dataUrl, "PNG", 0, 0, 297, 210);
      pdf.save(`YuktiLabs-Certificate-${certificateId}.pdf`);
    } catch (err) {
      console.error("[EXPORT] PDF download failed:", err);
    } finally {
      setExporting(null);
    }
  };

  const getVerifyUrl = () => {
    return `https://yuktilabskills.vercel.app/verify?id=${certificateId}`;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getVerifyUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const url = getVerifyUrl();
    if (navigator.share) {
      try {
        await navigator.share({
          title: "YuktiLabs Skill Credential",
          text: `Check out my verified skill certificate on YuktiLabs: ${certificateId}`,
          url: url,
        });
      } catch {
        handleCopyLink();
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <>
      {/* ═══════════════ MOBILE LAYOUT (< md) ═══════════════ */}
      <div className="md:hidden bg-card border border-border-dark rounded-3xl p-4 relative z-20 print:hidden shadow-lg space-y-3">
        
        {/* Row 1: Back button — full width */}
        <button
          onClick={() => router.back()}
          disabled={!!exporting}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-surface border border-border-dark text-neutral-600 font-bold text-xs hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft size={14} weight="bold" />
          <span>Back to Dashboard</span>
        </button>

        {/* Row 2: 4-icon grid */}
        <div className="grid grid-cols-4 gap-2">
          <button onClick={handleCopyLink} disabled={!!exporting}
            className="flex flex-col items-center gap-1.5 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-600 hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            <LinkSimple size={17} />
            <span className="text-[9px] font-bold uppercase tracking-wide">{copied ? "Copied!" : "Copy"}</span>
          </button>
          <button onClick={handleShare} disabled={!!exporting}
            className="flex flex-col items-center gap-1.5 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-600 hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            <ShareNetwork size={17} />
            <span className="text-[9px] font-bold uppercase tracking-wide">Share</span>
          </button>
          <button onClick={handlePrint} disabled={!!exporting}
            className="flex flex-col items-center gap-1.5 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-600 hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            <Printer size={17} />
            <span className="text-[9px] font-bold uppercase tracking-wide">Print</span>
          </button>
          <button onClick={handleDownloadPDF} disabled={!!exporting}
            className="flex flex-col items-center gap-1.5 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-600 hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            {exporting === "pdf" ? <Spinner size={17} className="animate-spin" /> : <FilePdf size={17} />}
            <span className="text-[9px] font-bold uppercase tracking-wide">PDF</span>
          </button>
        </div>

        {/* Row 3: JPG + Download PNG */}
        <div className="flex gap-2">
          <button onClick={() => handleDownloadImage("jpg")} disabled={!!exporting}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-700 font-extrabold text-xs hover:border-accent/40 transition-all cursor-pointer disabled:opacity-50">
            {exporting === "jpg" ? <Spinner size={14} className="animate-spin" /> : <DownloadSimple size={14} />}
            <span>JPG</span>
          </button>
          <button onClick={() => handleDownloadImage("png")} disabled={!!exporting}
            className="flex-[2] flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#FF4C00] text-white font-extrabold text-xs hover:bg-orange-600 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-60 shadow-md">
            {exporting === "png" ? <Spinner size={14} className="animate-spin" /> : <DownloadSimple size={14} weight="bold" />}
            <span>{exporting === "png" ? "Generating…" : "Download Certificate"}</span>
          </button>
        </div>
      </div>

      {/* ═══════════════ DESKTOP LAYOUT (≥ md) ═══════════════ */}
      <div className="hidden md:flex md:items-center justify-between gap-4 p-4 bg-card border border-border-dark rounded-3xl relative z-20 print:hidden">
        {/* Back */}
        <button onClick={() => router.back()} disabled={!!exporting}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-surface border border-border-dark text-neutral-700 font-bold text-xs hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
          <ArrowLeft size={15} weight="bold" />
          <span>Back</span>
        </button>

        {/* Options */}
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={handleCopyLink} disabled={!!exporting}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-surface border border-border-dark text-neutral-700 font-bold text-xs hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            <LinkSimple size={15} />
            <span>{copied ? "Copied!" : "Copy Link"}</span>
          </button>
          <button onClick={handleShare} disabled={!!exporting}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-surface border border-border-dark text-neutral-700 font-bold text-xs hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            <ShareNetwork size={15} />
            <span>Share</span>
          </button>
          <button onClick={handlePrint} disabled={!!exporting}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-surface border border-border-dark text-neutral-700 font-bold text-xs hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            <Printer size={15} />
            <span>Print</span>
          </button>

          <div className="h-5 w-px bg-border-dark mx-1" />

          <button onClick={() => handleDownloadImage("jpg")} disabled={!!exporting}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-surface border border-border-dark text-neutral-700 font-bold text-xs hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            {exporting === "jpg" ? <Spinner size={15} className="animate-spin" /> : <DownloadSimple size={15} />}
            <span>JPG</span>
          </button>
          <button onClick={handleDownloadPDF} disabled={!!exporting}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-surface border border-border-dark text-neutral-700 font-bold text-xs hover:border-accent/40 hover:text-neutral-900 transition-all cursor-pointer disabled:opacity-50">
            {exporting === "pdf" ? <Spinner size={15} className="animate-spin" /> : <FilePdf size={15} />}
            <span>PDF</span>
          </button>
          <button onClick={() => handleDownloadImage("png")} disabled={!!exporting}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#FF4C00] text-white font-extrabold text-xs hover:bg-orange-600 transition-all cursor-pointer shadow-glow-sm disabled:opacity-60">
            {exporting === "png" ? <Spinner size={15} className="animate-spin" /> : <DownloadSimple size={15} weight="bold" />}
            <span>{exporting === "png" ? "Generating PNG..." : "Download Certificate"}</span>
          </button>
        </div>
      </div>
    </>
  );
}

