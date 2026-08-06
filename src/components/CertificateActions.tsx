"use client";

import React, { useState } from "react";
import { ArrowLeft, Printer, DownloadSimple, Spinner } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";

interface CertificateActionsProps {
  certificateId: string;
}

export default function CertificateActions({ certificateId }: CertificateActionsProps) {
  const router = useRouter();
  const [downloading, setDownloading] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      // Wait for all fonts (including Dancing Script) to be fully loaded
      await document.fonts.ready;

      const html2canvas = (await import("html2canvas")).default;
      const el = document.getElementById("printable-certificate");
      if (!el) return;

      // Temporarily remove border-radius and box-shadow so PNG edges are clean
      const originalStyle = el.getAttribute("style") || "";
      el.style.borderRadius = "0";
      el.style.boxShadow = "none";

      const canvas = await html2canvas(el, {
        scale: 3,           // High resolution
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        logging: false,
        imageTimeout: 15000,
        // Ensure the element is captured at its full rendered size
        width: el.scrollWidth,
        height: el.scrollHeight,
        windowWidth: el.scrollWidth,
        windowHeight: el.scrollHeight,
        scrollX: 0,
        scrollY: 0,
        foreignObjectRendering: false,
        onclone: (clonedDoc) => {
          // Inject Dancing Script font into the cloned document
          const style = clonedDoc.createElement("style");
          style.textContent = `
            @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
          `;
          clonedDoc.head.appendChild(style);

          // Fix: make all images crossorigin so they render in canvas
          const images = clonedDoc.querySelectorAll("img");
          images.forEach((img) => {
            img.setAttribute("crossorigin", "anonymous");
          });
        },
      });

      // Restore styles
      el.setAttribute("style", originalStyle);

      // Download as PNG
      const link = document.createElement("a");
      link.download = `YuktiLabs-Certificate-${certificateId}.png`;
      link.href = canvas.toDataURL("image/png", 1.0);
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
      // Fallback to print dialog
      window.print();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-card border border-border-dark text-neutral-700 font-bold text-xs hover:border-accent/40 transition-all cursor-pointer"
      >
        <ArrowLeft size={15} weight="bold" />
        <span>Back</span>
      </button>

      {/* Right-side actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-card border border-border-dark text-neutral-700 font-bold text-xs hover:border-accent/40 transition-all cursor-pointer print:hidden"
        >
          <Printer size={15} />
          <span>Print</span>
        </button>

        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#FF4C00] text-white font-extrabold text-xs hover:bg-orange-600 transition-all cursor-pointer disabled:opacity-60 print:hidden"
        >
          {downloading ? (
            <Spinner size={15} className="animate-spin" />
          ) : (
            <DownloadSimple size={15} weight="bold" />
          )}
          <span>{downloading ? "Generating..." : "Download Certificate"}</span>
        </button>
      </div>
    </div>
  );
}
