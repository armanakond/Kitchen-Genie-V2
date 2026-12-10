import { z } from "zod";

const Ingredient = z.object({
  id: z.string(),
  name: z.string(),
  amount: z.string(),
  costPence: z.number().int().nonnegative(),
  job: z.string(),
  swap: z.string(),
});

const Step = z.object({
  id: z.string(),
  title: z.string(),
  action: z.string().min(10),
  uses: z.array(z.string()),
  heat: z.enum(["none", "low", "medium", "high"]),
  cue: z.string().min(5),
  timeHintSec: z.number().int().positive().optional(),
  why: z.string().min(10),
  commonMistake: z.object({ whatHappens: z.string(), fix: z.string() }),
  predict: z
    .object({
      question: z.string(),
      options: z.array(z.object({ text: z.string(), feedback: z.string() })).min(2),
      correct: z.number().int().nonnegative(),
    })
    .optional(),
});

const Reflect = z.object({
  check: z.string().min(5),
  tip: z.string().min(10),
});

export const RecipeData = z
  .object({
    equipment: z.array(z.string()).min(1),
    ingredients: z.array(Ingredient).min(1),
    steps: z.array(Step).min(2),
    reflect: z.array(Reflect).min(1).optional(),
  })
  .superRefine((r, ctx) => {
    const known = new Set(r.ingredients.map((i) => i.id));
    const used = new Set<string>();
    r.steps.forEach((s, k) => {
      s.uses.forEach((u) => {
        used.add(u);
        if (!known.has(u)) {
          ctx.addIssue({
            code: "custom",
            message: `Step "${s.id}" uses unknown ingredient "${u}"`,
            path: ["steps", k, "uses"],
          });
        }
      });
      if (s.predict && s.predict.correct >= s.predict.options.length) {
        ctx.addIssue({
          code: "custom",
          message: `Step "${s.id}": correct answer index is out of range`,
          path: ["steps", k, "predict", "correct"],
        });
      }
    });
    r.ingredients.forEach((i, k) => {
      if (!used.has(i.id)) {
        ctx.addIssue({
          code: "custom",
          message: `Ingredient "${i.id}" is never used in a step`,
          path: ["ingredients", k],
        });
      }
    });
  });

export const RecipeRow = z.object({
  id: z.string(),
  name: z.string(),
  skill: z.string(),
  minutes: z.number().int().positive(),
  data: RecipeData,
});

export type Recipe = z.infer<typeof RecipeRow>;