import type { z } from "zod";
import type { taskStatusEnum } from "~/features/tasks/models/task-model";

export type TaskStatusEnum = z.infer<typeof taskStatusEnum>;

export type TaskFilters = {
  status: TaskStatusEnum;
  tags: string[];
  query: string;
};
