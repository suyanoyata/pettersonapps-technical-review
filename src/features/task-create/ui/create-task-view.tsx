import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";

import { router } from "expo-router";

import { Button } from "heroui-native";

import { FormProvider, useForm } from "react-hook-form";

import { Keyboard, TouchableWithoutFeedback, View } from "react-native";

import { CreateTaskFormField } from "~/features/task-create/components/create-task-form-field";
import { CreateTaskSelectDate } from "~/features/task-create/components/create-task-select-date";
import { CreateTaskTagsMenu } from "~/features/task-create/components/create-task-tags";

import { createTaskSchema } from "~/features/task-create/models/create-task-model";
import type { TCreateTaskPayload } from "~/features/task-create/types";

import { tasksService } from "~/features/tasks/services/tasks-service";

export const CreateTaskView = () => {
  const form = useForm({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      tags: []
    }
  } as const);

  const { handleSubmit } = form;

  const {
    mutate: onCreateTaskHandler,
    isPending,
    isSuccess
  } = useMutation({
    mutationKey: ["task", "create"],
    mutationFn: async (data: TCreateTaskPayload) => tasksService.create(data),
    onSuccess: (_data, _vars, _onResult, ctx) => {
      ctx.client.invalidateQueries({
        queryKey: ["tasks"]
      });

      router.back();
    }
  });

  return (
    <FormProvider {...form}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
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

          <CreateTaskSelectDate />
          <CreateTaskTagsMenu />
          <Button
            isDisabled={isPending || isSuccess}
            onPress={handleSubmit((data) => onCreateTaskHandler(data))}
            className="mt-auto"
          >
            Create task
          </Button>
        </View>
      </TouchableWithoutFeedback>
    </FormProvider>
  );
};
