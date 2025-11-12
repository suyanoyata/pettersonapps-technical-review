import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "@firebase/auth";
import type { FirebaseError } from "firebase/app";
import { auth } from "~/features/_shared/lib/firebase";

import { FormError } from "~/features/_shared/types/errors";
import type { SignInPayload, SignUpPayload } from "~/features/auth/types";

class AuthService {
  public async signIn(payload: SignInPayload) {
    try {
      const { user } = await signInWithEmailAndPassword(
        auth,
        payload.email,
        payload.password
      );

      return user;
    } catch (e) {
      const error = e as FirebaseError;

      if (error.code === "auth/invalid-credential") {
        throw new FormError("root", "Incorrect email or password");
      }

      if (__DEV__) {
        console.warn(`Unhandled auth error: ${error.code} – ${error.message}`);
      }

      throw new FormError("root", "Something went wrong. Please try again.");
    }
  }
  public async signUp(payload: SignUpPayload) {
    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        payload.email,
        payload.password
      );

      return user;
    } catch (e) {
      const error = e as FirebaseError;

      if (error.code === "auth/email-already-in-use") {
        throw new FormError("email", "This email is already in use");
      }

      if (__DEV__) {
        console.warn(`Unhandled auth error: ${error.code} – ${error.message}`);
      }

      throw new FormError("root", "Something went wrong. Please try again.");
    }
  }
}

export const authService = new AuthService();
