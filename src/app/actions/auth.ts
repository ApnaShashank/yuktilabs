"use server";

import { connectToDatabase } from "@/lib/db";
import { hashPassword, comparePassword, signToken, setSessionCookie, clearSessionCookie, getSession } from "@/lib/auth";
import { ObjectId } from "mongodb";
import { redirect } from "next/navigation";

export async function registerUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "All fields are required" };
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail && email.toLowerCase() === adminEmail.toLowerCase()) {
    return { error: "This email is reserved for system administration." };
  }

  try {
    const { db } = await connectToDatabase();
    const existing = await db.collection("users").findOne({ email: email.toLowerCase() });
    if (existing) {
      return { error: "Email is already registered" };
    }

    const passwordHash = await hashPassword(password);
    
    // Create new user
    const newUser = {
      name,
      email: email.toLowerCase(),
      passwordHash,
      role: "user",
      createdAt: new Date(),
      profile: {
        avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
        bio: "Skill assessment candidate at YuktiLabs.",
        xp: 100, // starting XP
        streak: 1, // starting streak
        lastLoginDate: new Date(),
      },
    };

    const result = await db.collection("users").insertOne(newUser);
    const userId = result.insertedId.toString();

    // Create session token
    const token = signToken({ userId, email: newUser.email, role: newUser.role });
    await setSessionCookie(token);

    return { success: true };
  } catch (error: any) {
    return { error: error.message || "An unexpected error occurred during registration" };
  }
}

export async function loginUser(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (adminEmail && adminPassword && email.toLowerCase() === adminEmail.toLowerCase()) {
      if (password === adminPassword) {
        const { db } = await connectToDatabase();
        let user = await db.collection("users").findOne({ email: email.toLowerCase() });
        if (!user) {
          const passwordHash = await hashPassword(adminPassword);
          const newAdmin = {
            name: "Admin Administrator",
            email: email.toLowerCase(),
            passwordHash,
            role: "admin",
            createdAt: new Date(),
            profile: {
              avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=Admin`,
              bio: "Lead System Administrator at YuktiLabs.",
              xp: 1000,
              streak: 1,
              lastLoginDate: new Date(),
            },
          };
          const insertResult = await db.collection("users").insertOne(newAdmin);
          user = { _id: insertResult.insertedId, ...newAdmin };
        } else if (user.role !== "admin") {
          await db.collection("users").updateOne({ _id: user._id }, { $set: { role: "admin" } });
          user.role = "admin";
        }

        const token = signToken({
          userId: user._id.toString(),
          email: user.email,
          role: "admin",
        });
        await setSessionCookie(token);
        return { success: true };
      } else {
        return { error: "Invalid email or password" };
      }
    }

    const { db } = await connectToDatabase();
    const user = await db.collection("users").findOne({ email: email.toLowerCase() });
    if (!user) {
      return { error: "Invalid email or password" };
    }

    const match = await comparePassword(password, user.passwordHash);
    if (!match) {
      return { error: "Invalid email or password" };
    }

    // Update streak and lastLoginDate
    const today = new Date();
    const lastLogin = new Date(user.profile.lastLoginDate);
    
    // Calculate full days difference (floor for same-day = 0, next day = 1, etc.)
    const msPerDay = 1000 * 60 * 60 * 24;
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    const lastLoginMidnight = new Date(lastLogin.getFullYear(), lastLogin.getMonth(), lastLogin.getDate()).getTime();
    const diffDays = Math.floor((todayMidnight - lastLoginMidnight) / msPerDay);

    let newStreak = user.profile.streak || 1;
    let xpReward = 0;

    if (diffDays === 0) {
      // Same day login — keep streak as is, no reward
      newStreak = newStreak;
    } else if (diffDays === 1) {
      newStreak += 1;
      xpReward = 50; // daily streak bonus XP
    } else {
      newStreak = 1; // missed a day, reset streak
    }

    await db.collection("users").updateOne(
      { _id: user._id },
      {
        $set: {
          "profile.lastLoginDate": today,
          "profile.streak": newStreak,
        },
        $inc: {
          "profile.xp": xpReward,
        },
      }
    );

    const token = signToken({
      userId: user._id.toString(),
      email: user.email,
      role: user.role || "user",
    });
    await setSessionCookie(token);

    return { success: true };
  } catch (error: any) {
    return { error: error.message || "An unexpected error occurred during login" };
  }
}

export async function logoutUser() {
  await clearSessionCookie();
  redirect("/login");
}

export async function requestPasswordReset(formData: FormData) {
  const email = formData.get("email") as string;
  if (!email) {
    return { error: "Email is required" };
  }
  // Simulated success since no mail server is integrated yet
  return { success: "If a user is found with this email, a reset link will be sent shortly." };
}

export async function updateProfileSettings(formData: FormData) {
  const session = await getSession();
  if (!session) return { error: "Unauthorized" };

  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;
  const newPassword = formData.get("newPassword") as string;

  if (!name) return { error: "Name is required" };

  try {
    const { db } = await connectToDatabase();
    
    const updateDoc: Record<string, any> = {
      name,
      "profile.bio": bio || "",
    };

    if (newPassword && newPassword.trim().length >= 8) {
      updateDoc.passwordHash = await hashPassword(newPassword);
    }

    await db.collection("users").updateOne(
      { _id: new ObjectId(session.userId) },
      { $set: updateDoc }
    );

    return { success: "Profile settings updated successfully!" };
  } catch (error: any) {
    return { error: error.message || "Failed to update profile settings" };
  }
}

export async function checkAuthSession() {
  const session = await getSession();
  return { isLoggedIn: !!session };
}

async function verifyGoogleIdToken(idToken: string) {
  try {
    const res = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${idToken}`);
    if (!res.ok) {
      console.error("[GOOGLE AUTH] Token validation request failed");
      return null;
    }
    const payload = await res.json();
    
    // Verify client ID
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "327790112628-fr4ur7jd2dnim02lumn3h7m55bh189i7.apps.googleusercontent.com";
    if (payload.aud !== clientId) {
      console.error("[GOOGLE AUTH] Client ID (aud) mismatch:", payload.aud, "expected:", clientId);
      return null;
    }
    
    // Verify issuer
    if (payload.iss !== "accounts.google.com" && payload.iss !== "https://accounts.google.com") {
      console.error("[GOOGLE AUTH] Issuer mismatch:", payload.iss);
      return null;
    }
    
    // Verify expiration
    const now = Math.floor(Date.now() / 1000);
    if (Number(payload.exp) < now) {
      console.error("[GOOGLE AUTH] Token expired");
      return null;
    }
    
    return {
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
      googleId: payload.sub,
    };
  } catch (err) {
    console.error("[GOOGLE AUTH] Verification error:", err);
    return null;
  }
}

export async function loginWithGoogleAction(credential: string) {
  if (!credential) {
    return { error: "Google credentials are required" };
  }

  try {
    const payload = await verifyGoogleIdToken(credential);
    if (!payload) {
      return { error: "Failed to verify Google credentials" };
    }

    const { db } = await connectToDatabase();
    
    // Check if user exists
    let user = await db.collection("users").findOne({ email: payload.email.toLowerCase() });
    
    if (user) {
      // User exists - update login date, streak, and googleId
      const today = new Date();
      const lastLogin = user.profile?.lastLoginDate ? new Date(user.profile.lastLoginDate) : today;
      
      const msPerDay = 1000 * 60 * 60 * 24;
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
      const lastLoginMidnight = new Date(lastLogin.getFullYear(), lastLogin.getMonth(), lastLogin.getDate()).getTime();
      const diffDays = Math.floor((todayMidnight - lastLoginMidnight) / msPerDay);

      let newStreak = user.profile?.streak || 1;
      let xpReward = 0;

      if (diffDays === 0) {
        newStreak = newStreak;
      } else if (diffDays === 1) {
        newStreak += 1;
        xpReward = 50; // daily streak bonus XP
      } else {
        newStreak = 1;
      }

      await db.collection("users").updateOne(
        { _id: user._id },
        {
          $set: {
            "profile.lastLoginDate": today,
            "profile.streak": newStreak,
            googleId: payload.googleId,
          },
          $inc: {
            "profile.xp": xpReward,
          },
        }
      );

      // Create session
      const token = signToken({
        userId: user._id.toString(),
        email: user.email,
        role: user.role || "user",
      });
      await setSessionCookie(token);
      return { success: true };
    } else {
      // User doesn't exist - register a new user
      const newUser = {
        name: payload.name,
        email: payload.email.toLowerCase(),
        passwordHash: "", // Google accounts have no local password
        googleId: payload.googleId,
        role: "user",
        createdAt: new Date(),
        profile: {
          avatarUrl: payload.picture || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(payload.name)}`,
          bio: "Skill assessment candidate at YuktiLabs.",
          xp: 100, // starting XP
          streak: 1, // starting streak
          lastLoginDate: new Date(),
        },
      };

      const result = await db.collection("users").insertOne(newUser);
      const userId = result.insertedId.toString();

      // Create session
      const token = signToken({
        userId,
        email: newUser.email,
        role: newUser.role,
      });
      await setSessionCookie(token);
      return { success: true };
    }
  } catch (err: any) {
    return { error: err.message || "An unexpected error occurred during Google sign-in" };
  }
}
