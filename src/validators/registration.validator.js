import { z } from "zod";

export const registerPlayerSchema = z.object({
  playerId: z
    .number()
    .int()
    .positive("playerId must be a positive integer"),
});