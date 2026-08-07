"use client";

import React, { useEffect, useState } from "react";
import Certificate from "@/components/Certificate";
import CertificateActions from "@/components/CertificateActions";
import { saveCertificateImageAction } from "@/app/actions/assessment";

interface CertificatePageClientProps {
  certificateId: string;
  candidateName: string;
  assessmentTitle: string;
  score: number;
  grade: string;
  elapsedMinutes: number;
  level: string;
  issueDate: Date | string;
  hasImageUrl: boolean;
  qrCodeBase64: string;
}

export default function CertificatePageClient({
  certificateId,
  candidateName,
  assessmentTitle,
  score,
  grade,
  elapsedMinutes,
  level,
  issueDate,
  hasImageUrl,
  qrCodeBase64
}: CertificatePageClientProps) {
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
  
  useEffect(() => {
    // Background upload only if missing in database
    if (hasImageUrl) return;

    async function generateAndUpload() {
      try {
        // Wait for all fonts (including Dancing Script) to be fully loaded
        await document.fonts.ready;

        // Lazy load html-to-image
        const { toPng } = await import("html-to-image");
        const el = document.getElementById("printable-certificate");
        if (!el) return;

        // Temporarily normalize container styling for standard capture
        const originalStyle = el.getAttribute("style") || "";
        el.style.borderRadius = "0";
        el.style.boxShadow = "none";

        // Generate high-resolution base64 PNG
        const base64Image = await toPng(el, {
          pixelRatio: 4,      // Extremely high resolution
          cacheBust: true,
          skipFonts: false,
          styleSheetsFilter: (sheet: any) => {
            try {
              // Try accessing rules; if security error occurs, exclude this sheet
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

        // Restore styles
        el.setAttribute("style", originalStyle);

        // Save to ImageKit and update MongoDB
        await saveCertificateImageAction(certificateId, base64Image);
      } catch (err) {
        console.error("[BACKGROUND UPLOAD] Failed to auto-generate certificate image:", err);
      }
    }

    // Run after a slight delay to ensure browser layout has settled
    const timer = setTimeout(generateAndUpload, 1500);
    return () => clearTimeout(timer);
  }, [certificateId, hasImageUrl]);

  return (
    <main className="min-h-screen bg-dark py-10 px-4 sm:px-6 lg:px-8 text-left">
      {/* Global CSS for scaling and landscape printing */}
      <style dangerouslySetInnerHTML={{ __html: `
        .cert-scaler-wrapper {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        @media print {
          @page {
            size: landscape;
            margin: 0;
          }
          body * { visibility: hidden !important; }
          #printable-certificate, #printable-certificate * { visibility: visible !important; }
          #printable-certificate {
            position: fixed !important;
            inset: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            margin: 0 !important;
            padding: 0 !important;
            display: flex !important;
            flex-direction: row !important;
            transform: none !important;
            left: 0 !important;
            top: 0 !important;
          }
        }
      ` }} />

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Certificate Action bar */}
        <CertificateActions certificateId={certificateId} />

        {/* Scaled Preview Canvas */}
        <div 
          className="cert-scaler-wrapper"
          style={{
            "--cert-scale": scale,
            height: `${540 * scale}px`
          } as any}
        >
          <Certificate
            candidateName={candidateName}
            assessmentTitle={assessmentTitle}
            certificateNumber={certificateId}
            score={score}
            grade={grade}
            elapsedMinutes={elapsedMinutes}
            level={level}
            issueDate={issueDate}
            qrCodeBase64={qrCodeBase64}
          />
        </div>
      </div>
    </main>
  );
}
