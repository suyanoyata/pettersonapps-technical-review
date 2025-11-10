import type { z } from "zod";
import type { signInModel } from "~/features/auth/models";

export type SignInPayload = z.infer<typeof signInModel>;
