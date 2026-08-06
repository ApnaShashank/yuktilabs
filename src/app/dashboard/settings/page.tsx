import React from "react";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";
import SettingsContainer from "@/components/SettingsContainer";

export const metadata = {
  title: "Settings — YuktiLabs",
  description: "Manage your profile, security preferences, and account settings on YuktiLabs.",
};

export default async function SettingsPage() {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { db } = await connectToDatabase();

  const dbUser = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });
  if (!dbUser) return null;

  const serializedUser = JSON.parse(JSON.stringify(dbUser));

  const certCount = await db
    .collection("certificates")
    .countDocuments({ userId: session.userId });

  return (
    <div className="space-y-6 max-w-6xl mx-auto text-left">
      
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="font-heading font-extrabold text-3xl text-neutral-900 uppercase">
          Settings
        </h2>
        <p className="text-sm text-muted">
          Update your candidate profile details, domain goals, and connected accounts preferences.
        </p>
      </div>

      <SettingsContainer
        initialUser={serializedUser}
        certCount={certCount}
      />

    </div>
  );
}
