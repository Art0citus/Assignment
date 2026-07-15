import { z } from "zod";

export const createTournamentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Tournament name is required"),

  maxPlayers: z
    .number()
    .int()
    .positive("maxPlayers must be greater than 0"),
});