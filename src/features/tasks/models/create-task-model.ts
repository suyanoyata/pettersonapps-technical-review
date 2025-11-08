import { z } from "zod";

export const createTaskSchema = z.object({
  title: z
    .string("Task title is required")
    .min(6, "Should be at least 6 characters long"),
  description: z.string().nullable().optional(),
  tags: z.array(z.string())
});
