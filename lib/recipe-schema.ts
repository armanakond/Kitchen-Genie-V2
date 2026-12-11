import { z } from "zod";

const httpsUrl = z
  .string()
  .max(500)
  .refine((u) => {
    try {
      return new URL(u).protocol === "https:";
    } catch {
      return false;
    }
  }, "Links must start with https://");

const Ingredient = z.object({
  id: z.string(),
  name: z.string(),
  amount: z.string(),
  costPence: z.number().int().nonnegative(),
  job: z.string(),
  swap: z.string(),
  buyUrl: httpsUrl.optional(),
});

const Equipment = z.union([
  z.string(),
  z.object({ name: z.string(), buyUrl: httpsUrl.optional() }),
]);

const Look = z.object({
  text: z.string().min(2).max(70),
  image: z.string().max(500).optional(),
});

const Problem = z.object({
  question: z.string().min(5).max(80),
  options: z
    .array(z.object({ what: z.string().min(3).max(80), fix: z.string().min(3).max(140) }))
    .min(1)
    .max(4),
});

const Step = z.object({
  id: z.string(),
  title: z.string().min(2).max(40),
  do: z.array(z.string().min(3).max(100)).min(1).max(6),
  heat: z.enum(["none", "low", "medium", "high"]).optional(),
  timerSeconds: z.number().int().positive().optional(),
  expect: z.string().min(3).max(100).optional(),
  lookFor: z.array(Look).max(4).optional(),
  lookOut: z.array(z.string().min(3).max(80)).max(3).optional(),
  problems: z.array(Problem).max(3).optional(),
  why: z.string().max(140).optional(),
  uses: z.array(z.string()),
});

const Reflect = z.object({
  check: z.string().min(5),
  tip: z.string().min(10),
});

export const RecipeData = z
  .object({
    equipment: z.array(Equipment).min(1),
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