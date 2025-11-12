import type { z } from "zod";
import type { signInModel, signUpModel } from "~/features/auth/models";

export type SignInPayload = z.infer<typeof signInModel>;
export type SignUpPayload = z.infer<typeof signUpModel>;
