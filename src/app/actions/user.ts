"use server";

import { connectToDatabase } from "@/lib/db";
import { getSession, hashPassword } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function updateUserSettings(data: any) {
  const session = await getSession();
  if (!session) return { error: "Unauthorized" };

  // Validate overall payload size (Limit profile changes to 64KB max payload)
  const size = JSON.stringify(data).length;
  if (size > 64 * 1024) {
    return { error: "Payload size too large" };
  }

  try {
    const { db } = await connectToDatabase();
    
    const updateFields: Record<string, any> = {};

    // Helper to sanitize object strings
    const sanitizeStrings = (obj: any): any => {
      if (!obj || typeof obj !== "object") return obj;
      const copy = Array.isArray(obj) ? [] : {};
      for (const [k, v] of Object.entries(obj)) {
        if (typeof v === "string") {
          // Cap any single string property at 500 chars to prevent DB bloat
          (copy as any)[k] = v.substring(0, 500);
        } else if (typeof v === "object") {
          (copy as any)[k] = sanitizeStrings(v);
        } else {
          (copy as any)[k] = v;
        }
      }
      return copy;
    };

    // Map section details to user document properties
    if (data.personal) {
      const sanitizedPersonal = sanitizeStrings(data.personal);
      updateFields.name = sanitizedPersonal.fullName || "";
      updateFields["profile.personal"] = sanitizedPersonal;
    }
    if (data.avatarUrl && typeof data.avatarUrl === "string") {
      updateFields["profile.avatarUrl"] = data.avatarUrl.substring(0, 1000);
    }
    if (data.education) {
      updateFields["profile.education"] = sanitizeStrings(data.education);
    }
    if (data.learning) {
      updateFields["profile.learning"] = sanitizeStrings(data.learning);
    }
    if (data.career) {
      updateFields["profile.career"] = sanitizeStrings(data.career);
    }
    if (data.socials) {
      updateFields["profile.socials"] = sanitizeStrings(data.socials);
    }
    if (data.privacy) {
      updateFields["profile.privacy"] = sanitizeStrings(data.privacy);
    }
    if (data.notifications) {
      updateFields["profile.notifications"] = sanitizeStrings(data.notifications);
    }
    if (data.appearance) {
      updateFields["profile.appearance"] = sanitizeStrings(data.appearance);
    }
    if (data.certPreferences) {
      updateFields["profile.certPreferences"] = sanitizeStrings(data.certPreferences);
    }

    if (data.security?.newPassword && typeof data.security.newPassword === "string") {
      if (data.security.newPassword.length < 8 || data.security.newPassword.length > 100) {
        return { error: "Password must be between 8 and 100 characters long" };
      }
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
