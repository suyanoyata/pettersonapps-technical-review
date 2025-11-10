import { z } from "zod";

export const signInModel = z.object({
  email: z.email("Invalid email"),
  password: z
    .string("Password is required")
    .min(6, "Password should be at least 6 characters long")
});
