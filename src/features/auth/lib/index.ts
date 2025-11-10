import { signInWithEmailAndPassword } from "@firebase/auth";
import { auth } from "~/features/_shared/lib/firebase";

import type { SignInPayload } from "~/features/auth/types";

class AuthService {
  public async signIn(payload: SignInPayload) {
    return await signInWithEmailAndPassword(
      auth,
      payload.email,
      payload.password
    );
  }
}

export const authService = new AuthService();
