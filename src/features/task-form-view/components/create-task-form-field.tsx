import { TextField } from "heroui-native";

import { Controller, useFormContext } from "react-hook-form";

import type { TCreateTaskPayload } from "~/features/task-form-view/types";

interface ICreateTaskFormFieldProps {
  name: keyof TCreateTaskPayload;
  label: string;
  placeholder?: string;
}

interface ICreateTaskFormFieldOptions {
  required?: boolean;
  textArea?: boolean;
}

export const CreateTaskFormField = ({
  data,
  options
}: {
  data: ICreateTaskFormFieldProps;
  options: ICreateTaskFormFieldOptions;
}) => {
  const { control } = useFormContext<TCreateTaskPayload>();

  return (
    <Controller
      name={data.name}
      control={control}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <TextField isRequired={options.required} isInvalid={!!error}>
          <TextField.Label>{data.label}</TextField.Label>
          <TextField.Input
            multiline={options.textArea}
            placeholder={data.placeholder}
            value={value as string}
            onChangeText={onChange}
          />
          <TextField.ErrorMessage>{error?.message}</TextField.ErrorMessage>
        </TextField>
      )}
    />
  );
};
