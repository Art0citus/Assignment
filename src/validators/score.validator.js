import { z } from "zod";

export const submitScoreSchema = z.object({
  playerId: z
    .number()
    .int()
    .positive(),

  score: z
    .number()
    .int()
    .min(0, "Score cannot be negative"),
});