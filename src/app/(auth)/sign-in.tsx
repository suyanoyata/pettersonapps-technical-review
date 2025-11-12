import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";

import { Button, FormField as UIFormField } from "heroui-native";

import { FormProvider, useForm } from "react-hook-form";

import { Keyboard, View } from "react-native";
import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { FormField } from "~/features/_shared/components/form-field";
import { LoadingIndicator } from "~/features/_shared/components/loading-indicator";

import type { FormError } from "~/features/_shared/types/errors";
import { signInModel } from "~/features/auth/models";
import { authService } from "~/features/auth/services/auth-service";
import type { SignInPayload } from "~/features/auth/types";

export default function SignIn() {
  const form = useForm<SignInPayload>({
    resolver: zodResolver(signInModel)
  });

  const {
    handleSubmit,
    formState: { errors },
    setError
  } = form;

  const {
    mutate: onSignInHandler,
    isPending,
    isSuccess
  } = useMutation({
    mutationKey: ["auth", "sign-in"],
    mutationFn: (data: SignInPayload) => authService.signIn(data),
    onMutate: () => Keyboard.dismiss(),
    onError: (error: FormError) => {
      setError(error.path as keyof SignInPayload, {
        message: error.message
      });
    }
  });

  return (
    <FormProvider {...form}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior="padding"
        keyboardVerticalOffset={80}
      >
        <View className="justify-end flex-1 pb-safe-offset-8 mx-4 gap-2">
          <FormField<SignInPayload>
            data={{
              name: "email",
              label: "Email",
              placeholder: "example@acme.com"
            }}
            options={{
              inputMode: "email",
              required: true
            }}
          />
          <FormField<SignInPayload>
            data={{
              name: "password",
              label: "Password",
              placeholder: "Enter your password here...",
              description: "Password should be at least 6 characters long"
            }}
            options={{
              required: true,
              secure: true
            }}
          />
          <UIFormField isInvalid={!!errors?.root}>
            <UIFormField.Indicator className="w-full">
              <Button
                isDisabled={isPending || isSuccess}
                onPress={handleSubmit((data) => onSignInHandler(data))}
                skipLayoutAnimation
              >
                {(isPending || isSuccess) && <LoadingIndicator mini />}
                <Button.Label>Sign In</Button.Label>
              </Button>
            </UIFormField.Indicator>
            <UIFormField.ErrorMessage>
              {errors?.root?.message}
            </UIFormField.ErrorMessage>
          </UIFormField>
        </View>
      </KeyboardAvoidingView>
    </FormProvider>
  );
}
