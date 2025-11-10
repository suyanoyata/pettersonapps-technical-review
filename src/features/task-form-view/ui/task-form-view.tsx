import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";

import { router } from "expo-router";

import { Button } from "heroui-native";

import { FormProvider, useForm } from "react-hook-form";

import { Keyboard, TouchableWithoutFeedback, View } from "react-native";
import { queries } from "~/features/_shared/api";
import { LoadingIndicator } from "~/features/_shared/components/loading-indicator";

import { CreateTaskFormField } from "~/features/task-form-view/components/create-task-form-field";
import { CreateTaskSelectDate } from "~/features/task-form-view/components/create-task-select-date";
import { CreateTaskTagsMenu } from "~/features/task-form-view/components/create-task-tags";

import { createTaskSchema } from "~/features/task-form-view/models/create-task-model";
import type { TCreateTaskPayload } from "~/features/task-form-view/types";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";

import { tasksService } from "~/features/tasks/services/tasks-service";

export const TaskFormView = () => {
  const { currentTaskId } = useTaskStore();

  const { isPending: isExistingTaskFetching, data: existingTaskData } =
    useQuery({
      ...queries.tasks.get(currentTaskId),
      enabled: !!currentTaskId
    });

  const defaultValues = existingTaskData ? existingTaskData : { tags: [] };

  const form = useForm({
    resolver: zodResolver(createTaskSchema),
    defaultValues
  } as const);

  const { handleSubmit } = form;

  const {
    mutate: onSubmitTaskHandler,
    isPending,
    isSuccess
  } = useMutation({
    mutationKey: ["task", currentTaskId ? "edit" : "create"],
    mutationFn: async (data: TCreateTaskPayload) => {
      if (currentTaskId) {
        return tasksService.edit(currentTaskId, data);
      }

      return tasksService.create(data);
    },
    onSuccess: (_data, _vars, _onResult, ctx) => {
      if (currentTaskId) {
        ctx.client.invalidateQueries({
          queryKey: queries.tasks.get(currentTaskId).queryKey
        });
      }

      ctx.client.invalidateQueries({
        queryKey: ["tasks", "list"],
        exact: false
      });

      router.back();
    }
  });

  if (currentTaskId && isExistingTaskFetching) {
    return (
      <View className="flex-1 items-center justify-center">
        <LoadingIndicator />
      </View>
    );
  }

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
            onPress={handleSubmit((data) => onSubmitTaskHandler(data))}
            className="mt-auto"
          >
            {currentTaskId ? "Edit task" : "Create task"}
          </Button>
        </View>
      </TouchableWithoutFeedback>
    </FormProvider>
  );
};
