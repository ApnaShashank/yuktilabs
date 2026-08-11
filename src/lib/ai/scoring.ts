export function calculateWeightedScore(scores: {
  technicalCorrectness: number;
  conceptCoverage: number;
  relevance: number;
  clarity: number;
  answerLength: number;
}): number {
  const weighted =
    (scores.technicalCorrectness || 0) * 0.40 +
    (scores.conceptCoverage || 0) * 0.30 +
    (scores.relevance || 0) * 0.15 +
    (scores.clarity || 0) * 0.10 +
    (scores.answerLength || 0) * 0.05;
  return Math.round(weighted);
}
