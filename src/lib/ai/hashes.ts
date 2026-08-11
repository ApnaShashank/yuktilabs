import crypto from "crypto";

export function generateAnswerHash(attemptId: string, questionId: string, answer: string): string {
  const normalized = (answer || "")
    .trim()
    .toLowerCase()
    .replace(/[\s\t\r\n]+/g, " ");
  return crypto
    .createHash("sha256")
    .update(`${attemptId}:${questionId}:${normalized}`)
    .digest("hex");
}
