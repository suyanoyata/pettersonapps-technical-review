import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";

import { Button } from "heroui-native";

import { queries } from "~/features/_shared/api";
import { useChangeTaskStatus } from "~/features/tasks/api/mutations/use-change-task-status";

import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export const TaskDetailsStatusButton = () => {
  const { currentTaskId } = useTaskStore();

  const { data } = useQuery(queries.tasks.get(currentTaskId));

  const isTaskCompleted = data?.status === "Completed";

  const { mutate } = useChangeTaskStatus({
    onSuccess: (_data, _vars, _res, ctx) => {
      ctx.client.invalidateQueries({
        queryKey: ["tasks", "list"],
        exact: false
      });

      ctx.client.invalidateQueries({
        queryKey: ["tasks", "get", "task", currentTaskId]
      });

      router.back();
    }
  });

  if (!data) return null;

  return (
    <Button
      onPress={() => {
        mutate({
          taskId: data.id,
          status: !isTaskCompleted ? "Completed" : "Uncompleted"
        });
      }}
      className="mt-auto mb-safe-offset-6"
    >
      Mark as {!isTaskCompleted ? "Completed" : "Uncompleted"}
    </Button>
  );
};
