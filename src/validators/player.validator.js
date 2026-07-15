import { z } from "zod";

export const createPlayerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required"),

  email: z
    .email("Invalid email address"),

  country: z
    .string()
    .trim()
    .min(1, "Country is required"),
});