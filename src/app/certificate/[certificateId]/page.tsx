import React from "react";
import { connectToDatabase } from "@/lib/db";
import { notFound } from "next/navigation";
import { ObjectId } from "mongodb";
import CertificatePageClient from "@/components/CertificatePageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const { certificateId } = await params;
  const { db } = await connectToDatabase();
  const cert = await db
    .collection("certificates")
    .findOne({ certificateNumber: certificateId });

  if (!cert) {
    return {
      title: "Certificate Verification — YuktiLabs",
    };
  }

  // Use ImageKit URL if already generated, otherwise fallback
  const shareImage = cert.certificateImageUrl || "https://yuktilabs.com/only-logo.png";

  return {
    title: `Certificate: ${cert.candidateName} — YuktiLabs`,
    description: `Official skill credential for ${cert.candidateName} in ${cert.assessmentTitle} with score of ${cert.score}% and grade of ${cert.grade}.`,
    openGraph: {
      title: `Certificate: ${cert.candidateName} — YuktiLabs`,
      description: `Official skill credential for ${cert.candidateName} in ${cert.assessmentTitle}.`,
      images: [{ url: shareImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: `Certificate: ${cert.candidateName} — YuktiLabs`,
      description: `Official skill credential for ${cert.candidateName} in ${cert.assessmentTitle}.`,
      images: [shareImage],
    },
  };
}

export default async function CertificateViewerPage({
  params,
}: {
  params: Promise<{ certificateId: string }>;
}) {
  const { certificateId } = await params;
  const { db } = await connectToDatabase();

  const cert = await db
    .collection("certificates")
    .findOne({ certificateNumber: certificateId });

  if (!cert) {
    notFound();
  }

  // Fetch assessment and attempt details
  const [assess, attempt] = await Promise.all([
    db.collection("assessments").findOne({ slug: cert.assessmentSlug }),
    cert.attemptId
      ? db
          .collection("attempts")
          .findOne({ _id: new ObjectId(cert.attemptId) })
          .catch(() => null)
      : Promise.resolve(null),
  ]);

  const level = assess?.difficulty || "All Levels";

  // Calculate actual elapsed test time
  let elapsedMinutes = 15;
  if (attempt && attempt.startedAt && attempt.submittedAt) {
    const diffMs =
      new Date(attempt.submittedAt).getTime() -
      new Date(attempt.startedAt).getTime();
    elapsedMinutes = Math.max(1, Math.round(diffMs / 60000));
  }

  // Pre-fetch QR code server-side as base64 to avoid client-side CORS issues
  const verifyUrl = `https://yuktilabskills.vercel.app/verify?id=${certificateId}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=96x96&data=${encodeURIComponent(verifyUrl)}&format=png&color=1a1a1a&bgcolor=ffffff`;
  let qrCodeBase64 = "";
  try {
    const qrRes = await fetch(qrUrl);
    if (qrRes.ok) {
      const arrayBuffer = await qrRes.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      qrCodeBase64 = `data:image/png;base64,${buffer.toString("base64")}`;
    }
  } catch (e) {
    console.error("Failed to fetch QR code server-side:", e);
  }

  return (
    <CertificatePageClient
      certificateId={certificateId}
      candidateName={cert.candidateName}
      assessmentTitle={cert.assessmentTitle}
      score={cert.score}
      grade={cert.grade}
      elapsedMinutes={elapsedMinutes}
      level={level}
      issueDate={cert.issueDate}
      hasImageUrl={!!cert.certificateImageUrl}
      qrCodeBase64={qrCodeBase64}
    />
  );
}
