import { type UseMutationOptions, useMutation } from "@tanstack/react-query";
import { tasksService } from "~/features/tasks/services/tasks-service";

import type { Task } from "~/features/tasks/types";
import type { TaskFilters } from "~/features/tasks/types/task-filters";

type MutationPayload = {
  taskId: Task["id"];
  status: TaskFilters["status"];
};

export const useChangeTaskStatus = (
  options?: UseMutationOptions<boolean, Error, MutationPayload>
) => {
  return useMutation({
    mutationKey: ["task", "status"],
    mutationFn: async (payload: MutationPayload) => {
      return await tasksService.changeStatus(payload.taskId, payload.status);
    },
    ...options
  });
};
