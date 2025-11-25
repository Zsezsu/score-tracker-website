import { z } from "zod";

export const createPlayerSchema = z.object({
  nickname: z
    .string()
    .trim()
    .min(1, "Nickname is required")
    .max(50, "Nickname must be at most 50 characters long"),
  kind: z.enum(["registered", "guest"]).optional(),
});

export type CreatePlayerInput = z.infer<typeof createPlayerSchema>;
