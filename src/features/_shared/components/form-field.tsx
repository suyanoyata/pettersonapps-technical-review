import { TextField, useThemeColor } from "heroui-native";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";

import {
  Controller,
  type FieldValues,
  type Path,
  useFormContext
} from "react-hook-form";
import { type InputModeOptions, Pressable } from "react-native";
import { ICON_SIZE } from "~/features/_shared/constants";

interface IFormFieldProps<T> {
  name: keyof T;
  label: string;
  placeholder?: string;
  description?: string;
}

interface IFormFieldOptions {
  required?: boolean;
  textArea?: boolean;
  secure?: boolean;
  inputMode?: InputModeOptions;
}

export const FormField = <T extends FieldValues>({
  data,
  options
}: {
  data: IFormFieldProps<T>;
  options?: IFormFieldOptions;
}) => {
  const [secureTextEntry, setSecureTextEntry] = useState(options?.secure);

  const { control } = useFormContext<T>();

  const foreground = useThemeColor("muted");

  const PasswordIcon = secureTextEntry ? Eye : EyeOff;

  return (
    <Controller
      name={data.name as Path<T>}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <TextField isRequired={options?.required} isInvalid={!!error}>
          <TextField.Label>{data.label}</TextField.Label>
          <TextField.Input
            inputMode={options?.inputMode}
            multiline={options?.textArea}
            placeholder={data.placeholder}
            value={value as string}
            onChangeText={onChange}
            secureTextEntry={secureTextEntry}
          >
            {options?.secure && (
              <TextField.InputEndContent>
                <Pressable
                  onPress={() => setSecureTextEntry((prev) => !prev)}
                  hitSlop={15}
                >
                  <PasswordIcon color={foreground} size={ICON_SIZE + 4} />
                </Pressable>
              </TextField.InputEndContent>
            )}
          </TextField.Input>
          {data.description && (
            <TextField.Description>{data.description}</TextField.Description>
          )}
          <TextField.ErrorMessage>{error?.message}</TextField.ErrorMessage>
        </TextField>
      )}
    />
  );
};
