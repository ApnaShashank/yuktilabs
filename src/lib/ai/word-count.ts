export function countWords(text: string): number {
  if (!text) return 0;
  const normalized = text
    .trim()
    .replace(/[\s\t\r\n]+/g, " ");
  if (!normalized) return 0;
  return normalized.split(" ").filter(Boolean).length;
}
