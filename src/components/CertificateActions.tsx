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
  const [downloadingPng, setDownloadingPng] = useState(false);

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
      {/* ═══════════════ Custom Uiverse Download Button Styling ═══════════════ */}
      <style dangerouslySetInnerHTML={{ __html: `
        .uiverse-download-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .uiverse-label {
          background-color: rgba(255, 77, 0, 0.03);
          border: 2px solid #FF4D00;
          display: flex;
          align-items: center;
          border-radius: 50px;
          width: 172px;
          height: 44px;
          cursor: pointer;
          transition: all 0.4s ease;
          padding: 3px;
          position: relative;
          user-select: none;
        }

        .uiverse-label::before {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          right: 0;
          background-color: #FF4D00;
          width: 6px;
          height: 6px;
          transition: all 0.4s ease;
          border-radius: 100%;
          margin: auto;
          opacity: 0;
          visibility: hidden;
        }

        .uiverse-label .uiverse-input {
          display: none;
        }

        .uiverse-label .uiverse-title {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #FF4D00;
          transition: all 0.4s ease;
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          text-align: center;
        }

        .uiverse-label .uiverse-title:last-child {
          opacity: 0;
          visibility: hidden;
          color: rgb(34, 197, 94);
        }

        .uiverse-label .uiverse-circle {
          height: 34px;
          width: 34px;
          border-radius: 50%;
          background-color: #FF4D00;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: all 0.4s ease;
          position: relative;
          box-shadow: 0 0 0 0 rgba(255, 77, 0, 0.2);
          overflow: hidden;
          z-index: 2;
        }

        .uiverse-label .uiverse-circle .uiverse-icon {
          color: #fff;
          width: 16px;
          height: 16px;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          transition: all 0.4s ease;
        }

        .uiverse-label .uiverse-circle .uiverse-square {
          aspect-ratio: 1;
          width: 10px;
          border-radius: 1.5px;
          background-color: #fff;
          opacity: 0;
          visibility: hidden;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          transition: all 0.4s ease;
        }

        .uiverse-label .uiverse-circle::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0;
          background-color: #CC3D00;
          width: 100%;
          height: 0;
          transition: all 0.4s ease;
        }

        .uiverse-label:has(.uiverse-input:checked) {
          width: 44px;
          animation: uiverse-installed 0.4s ease 3.5s forwards;
        }

        .uiverse-label:has(.uiverse-input:checked)::before {
          animation: uiverse-rotate 3s ease-in-out 0.4s forwards;
        }

        .uiverse-label .uiverse-input:checked + .uiverse-circle {
          animation:
            uiverse-pulse 1s forwards,
            uiverse-circleDelete 0.2s ease 3.5s forwards;
          rotate: 180deg;
        }

        .uiverse-label .uiverse-input:checked + .uiverse-circle::before {
          animation: uiverse-installing 3s ease-in-out forwards;
        }

        .uiverse-label .uiverse-input:checked + .uiverse-circle .uiverse-icon {
          opacity: 0;
          visibility: hidden;
        }

        .uiverse-label .uiverse-input:checked ~ .uiverse-circle .uiverse-square {
          opacity: 1;
          visibility: visible;
        }

        .uiverse-label .uiverse-input:checked ~ .uiverse-title {
          opacity: 0;
          visibility: hidden;
        }

        .uiverse-label .uiverse-input:checked ~ .uiverse-title:last-child {
          animation: uiverse-showInstalledMessage 0.4s ease 3.5s forwards;
        }

        @keyframes uiverse-pulse {
          0% {
            scale: 0.95;
            box-shadow: 0 0 0 0 rgba(255, 77, 0, 0.7);
          }
          70% {
            scale: 1;
            box-shadow: 0 0 0 12px rgba(255, 77, 0, 0);
          }
          100% {
            scale: 0.95;
            box-shadow: 0 0 0 0 rgba(255, 77, 0, 0);
          }
        }

        @keyframes uiverse-installing {
          from {
            height: 0;
          }
          to {
            height: 100%;
          }
        }

        @keyframes uiverse-rotate {
          0% {
            transform: rotate(-90deg) translate(21px) rotate(0);
            opacity: 1;
            visibility: visible;
          }
          99% {
            transform: rotate(270deg) translate(21px) rotate(270deg);
            opacity: 1;
            visibility: visible;
          }
          100% {
            opacity: 0;
            visibility: hidden;
          }
        }

        @keyframes uiverse-installed {
          100% {
            width: 152px;
            border-color: rgb(34, 197, 94);
            background-color: rgba(34, 197, 94, 0.05);
          }
        }

        @keyframes uiverse-circleDelete {
          100% {
            opacity: 0;
            visibility: hidden;
          }
        }

        @keyframes uiverse-showInstalledMessage {
          100% {
            opacity: 1;
            visibility: visible;
            right: 50px;
          }
        }
      ` }} />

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
        <div className="flex gap-2 items-center justify-between">
          <button onClick={() => handleDownloadImage("jpg")} disabled={!!exporting}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-surface border border-border-dark text-neutral-700 font-extrabold text-xs hover:border-accent/40 transition-all cursor-pointer disabled:opacity-50"
            style={{ height: "44px" }}
          >
            {exporting === "jpg" ? <Spinner size={14} className="animate-spin" /> : <DownloadSimple size={14} />}
            <span>JPG</span>
          </button>
          
          <div className="flex-[1.5] flex justify-end">
            <label className="uiverse-label">
              <input 
                type="checkbox" 
                className="uiverse-input" 
                checked={downloadingPng} 
                onChange={() => {}}
                onClick={() => {
                  if (!exporting) {
                    setDownloadingPng(true);
                    handleDownloadImage("png");
                    setTimeout(() => setDownloadingPng(false), 6000);
                  }
                }}
              />
              <span className="uiverse-circle">
                <svg
                  className="uiverse-icon"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M12 19V5m0 14-4-4m4 4 4-4"
                  ></path>
                </svg>
                <div className="uiverse-square"></div>
              </span>
              <p className="uiverse-title">Download</p>
              <p className="uiverse-title">Saved!</p>
            </label>
          </div>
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
          
          <div className="pl-1">
            <label className="uiverse-label">
              <input 
                type="checkbox" 
                className="uiverse-input" 
                checked={downloadingPng} 
                onChange={() => {}}
                onClick={() => {
                  if (!exporting) {
                    setDownloadingPng(true);
                    handleDownloadImage("png");
                    setTimeout(() => setDownloadingPng(false), 6000);
                  }
                }}
              />
              <span className="uiverse-circle">
                <svg
                  className="uiverse-icon"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M12 19V5m0 14-4-4m4 4 4-4"
                  ></path>
                </svg>
                <div className="uiverse-square"></div>
              </span>
              <p className="uiverse-title">Download</p>
              <p className="uiverse-title">Saved!</p>
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

