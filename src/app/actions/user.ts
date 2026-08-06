"use server";

import { connectToDatabase } from "@/lib/db";
import { getSession, hashPassword } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function updateUserSettings(data: any) {
  const session = await getSession();
  if (!session) return { error: "Unauthorized" };

  try {
    const { db } = await connectToDatabase();
    
    const updateFields: Record<string, any> = {};

    // Map section details to user document properties
    if (data.personal) {
      updateFields.name = data.personal.fullName || "";
      updateFields["profile.personal"] = data.personal;
    }
    if (data.avatarUrl) {
      updateFields["profile.avatarUrl"] = data.avatarUrl;
    }
    if (data.education) {
      updateFields["profile.education"] = data.education;
    }
    if (data.learning) {
      updateFields["profile.learning"] = data.learning;
    }
    if (data.career) {
      updateFields["profile.career"] = data.career;
    }
    if (data.socials) {
      updateFields["profile.socials"] = data.socials;
    }
    if (data.privacy) {
      updateFields["profile.privacy"] = data.privacy;
    }
    if (data.notifications) {
      updateFields["profile.notifications"] = data.notifications;
    }
    if (data.appearance) {
      updateFields["profile.appearance"] = data.appearance;
    }
    if (data.certPreferences) {
      updateFields["profile.certPreferences"] = data.certPreferences;
    }

    if (data.security?.newPassword) {
      updateFields.passwordHash = await hashPassword(data.security.newPassword);
    }

    await db.collection("users").updateOne(
      { _id: new ObjectId(session.userId) },
      { $set: updateFields }
    );

    return { success: "Settings updated successfully!" };
  } catch (error: any) {
    return { error: error.message || "Failed to save settings changes" };
  }
}

export async function deleteUserAccount() {
  const session = await getSession();
  if (!session) return { error: "Unauthorized" };

  try {
    const { db } = await connectToDatabase();
    const userIdObj = new ObjectId(session.userId);

    // Delete user, attempts, certificates
    await db.collection("users").deleteOne({ _id: userIdObj });
    await db.collection("attempts").deleteMany({ userId: session.userId });
    await db.collection("certificates").deleteMany({ userId: session.userId });

    return { success: "Account permanently deleted" };
  } catch (error: any) {
    return { error: error.message || "Failed to delete account" };
  }
}

export async function getProfileCompletionAction() {
  const session = await getSession();
  if (!session) return 0;
  
  const { db } = await connectToDatabase();
  const user = await db.collection("users").findOne({ _id: new ObjectId(session.userId) });
  if (!user) return 0;

  const fields = [
    user.name,
    user.profile?.personal?.username,
    user.profile?.personal?.displayName,
    user.profile?.personal?.phone,
    user.profile?.personal?.city,
    user.profile?.personal?.country,
    user.profile?.education?.qualification,
    user.profile?.education?.college,
    user.profile?.socials?.linkedin,
    user.profile?.socials?.github,
    user.profile?.socials?.portfolio
  ];

  const filledCount = fields.filter((f) => {
    if (f === undefined || f === null) return false;
    if (typeof f === "string") return f.trim().length > 0;
    return true;
  }).length;

  return Math.round((filledCount / fields.length) * 100);
}
