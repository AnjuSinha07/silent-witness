import { z } from "zod";

export const reportSchema = z.object({
  category: z.enum([
    "poor_lighting",
    "harassment",
    "theft_snatching",
    "unsafe_public_space",
    "other",
  ]),

  areaId: z.string().min(1),

  timeBucket: z.enum([
    "morning",
    "afternoon",
    "evening",
    "night",
  ]),

  note: z
    .string()
    .max(240)
    .optional(),
});

export type ReportInput = z.infer<typeof reportSchema>;
