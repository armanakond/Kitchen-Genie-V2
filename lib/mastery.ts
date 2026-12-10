export const MASTERY_COOKS = 3;

export type MasteryAttempt = { hints: "guided" | "solo"; created_at: string };

export function skillProgress(attempts: MasteryAttempt[]) {
  const sorted = [...attempts].sort((a, b) => a.created_at.localeCompare(b.created_at));
  const cooks = sorted.length;
  const last = sorted[sorted.length - 1];
  const mastered = cooks >= MASTERY_COOKS && last?.hints === "solo";
  return { cooks, mastered };
}