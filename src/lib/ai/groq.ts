import Groq from "groq-sdk";

const keys = (process.env.GROQ_API_KEYS || "").split(",").map(k => k.trim()).filter(Boolean);
let currentKeyIndex = 0;

export function getGroqClient(): Groq {
  const apiKey = keys.length > 0 ? keys[currentKeyIndex] : process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("Groq API key is not configured on the server.");
  }
  return new Groq({ apiKey });
}

export function rotateGroqKey(): void {
  if (keys.length > 1) {
    currentKeyIndex = (currentKeyIndex + 1) % keys.length;
    console.log(`[GROQ] Rotated API Key to index ${currentKeyIndex}`);
  }
}
