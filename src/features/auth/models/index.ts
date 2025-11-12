import { z } from "zod";

export const signInModel = z.object({
  email: z.email("Please enter a valid email address"),
  password: z
    .string("Password is required")
    .min(6, "Password must be at least 6 characters long")
});

export const signUpModel = z
  .object({
    email: z.email("Please enter a valid email address"),
    password: z
      .string("Password is required")
      .min(6, "Password must be at least 6 characters long"),
    confirmPassword: z.string("Confirm password is required")
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    error: "Passwords do not match"
  });
