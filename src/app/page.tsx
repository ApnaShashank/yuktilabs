"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Dashboard from "@/components/Dashboard";
import Metrics from "@/components/Metrics";
import AssessmentsGrid from "@/components/AssessmentsGrid";
import CertificateShowcase from "@/components/CertificateShowcase";
import MascotShare from "@/components/MascotShare";
import Leaderboard from "@/components/Leaderboard";
import Testimonials from "@/components/Testimonials";
import FaqAccordion from "@/components/FaqAccordion";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import CertificateVerifyModal from "@/components/CertificateVerifyModal";
import MobileNav from "@/components/MobileNav";
import { checkAuthSession } from "@/app/actions/auth";

export default function Home() {
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [verifyCertId, setVerifyCertId] = useState("YUKTI-2026-8942-X");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    async function fetchSession() {
      const res = await checkAuthSession();
      setIsLoggedIn(res.isLoggedIn);
    }
    fetchSession();
  }, []);

  const openVerifyModal = () => {
    setIsVerifyModalOpen(true);
  };

  const openVerifyModalWithId = (id: string) => {
    setVerifyCertId(id);
    setIsVerifyModalOpen(true);
  };

  const closeVerifyModal = () => {
    setIsVerifyModalOpen(false);
  };

  return (
    <main className="min-h-screen bg-dark text-neutral-900 pb-20 md:pb-0">
      <Navbar
        onOpenVerifyModal={openVerifyModal}
        onOpenVerifyModalWithId={openVerifyModalWithId}
        isLoggedIn={isLoggedIn}
      />
      <Hero onOpenVerifyModal={openVerifyModal} isLoggedIn={isLoggedIn} />
      <Dashboard onOpenVerifyModalWithId={openVerifyModalWithId} />
      <Metrics />
      <AssessmentsGrid />
      <CertificateShowcase onOpenVerifyModal={openVerifyModal} />
      <MascotShare />
      <Leaderboard />
      <Testimonials />
      <FaqAccordion />
      <FinalCta onOpenVerifyModal={openVerifyModal} />
      <Footer onOpenVerifyModalWithId={openVerifyModalWithId} />

      <CertificateVerifyModal
        isOpen={isVerifyModalOpen}
        onClose={closeVerifyModal}
        initialCertId={verifyCertId}
      />
      
      <MobileNav />
    </main>
  );
}
