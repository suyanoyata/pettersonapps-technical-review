import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "heroui-native";

import { FormProvider, useForm } from "react-hook-form";

import { View } from "react-native";

import { CreateTaskFormField } from "~/features/tasks/components/create-task-form-field";
import { CreateTaskTagsMenu } from "~/features/tasks/components/create-task-tags";

import { createTaskSchema } from "~/features/tasks/models/create-task-model";

import type { TCreateTaskPayload } from "~/features/tasks/types";

export const CreateTaskView = () => {
  const form = useForm<TCreateTaskPayload>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      tags: []
    }
  });

  const { handleSubmit } = form;

  const onCreateTaskHandler = (data: TCreateTaskPayload) => console.log(data);

  return (
    <FormProvider {...form}>
      <View className="p-2 gap-2 flex-1 pb-safe-offset-6">
        <CreateTaskFormField
          data={{
            name: "title",
            label: "Title",
            placeholder: "Example: Buy some groceries"
          }}
          options={{
            required: true
          }}
        />
        <CreateTaskFormField
          data={{
            name: "description",
            label: "Description",
            placeholder: "Example: Tomatoes 1kg"
          }}
          options={{
            textArea: true
          }}
        />
        <CreateTaskTagsMenu />
        <Button onPress={handleSubmit(onCreateTaskHandler)} className="mt-auto">
          Create task
        </Button>
      </View>
    </FormProvider>
  );
};
