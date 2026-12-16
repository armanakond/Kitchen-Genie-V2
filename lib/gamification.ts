import { cache } from "react";
import { getAttempts } from "@/lib/progress";
import { skillProgress } from "@/lib/mastery";

export const SKILLS = ["Dry-pan searing", "Boiling and simmering", "Knife basics"];

const TITLES = ["Prep Cook", "Line Cook", "Sous Chef", "Head Chef", "Executive Chef"];
export const XP_PER_COOK = 50;
export const XP_PER_MASTERY = 150;
export const XP_PER_LEVEL = 200;

type Attempts = Awaited<ReturnType<typeof getAttempts>>;

function dayKey(d: Date) {
  return d.toLocaleDateString("en-CA", { timeZone: "Europe/London" });
}

export function computePlayer(attempts: Attempts) {
  const skills = SKILLS.map((name) => {
    const p = skillProgress(attempts.filter((a) => a.recipes?.skill === name));
    return { name, cooks: p.cooks, mastered: p.mastered };
  });
  const mastered = skills.filter((s) => s.mastered).length;

  const xp = attempts.length * XP_PER_COOK + mastered * XP_PER_MASTERY;
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  const title = TITLES[Math.min(level - 1, TITLES.length - 1)];

  // consecutive days with at least one cook (today or yesterday keeps it alive)
  const days = new Set(attempts.map((a) => dayKey(new Date(a.created_at))));
  const cur = new Date();
  if (!days.has(dayKey(cur))) cur.setDate(cur.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cur))) {
    streak++;
    cur.setDate(cur.getDate() - 1);
  }

  return { xp, level, title, streak, mastered, skills, cooks: attempts.length };
}

export const getPlayer = cache(async () => computePlayer(await getAttempts()));