import type { UseMutationOptions } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";
import { tasksService } from "~/features/tasks/services/tasks-service";

import type { Task } from "~/features/tasks/types";

export const useDeleteTask = (
  options?: UseMutationOptions<void, Error, Task["id"]>
) => {
  return useMutation({
    mutationKey: ["task", "delete"],
    mutationFn: async (taskId: Task["id"]) => {
      return tasksService.deleteById(taskId);
    },
    ...options
  });
};
