import type { z } from "zod";

import type { createTaskSchema } from "~/features/tasks/models/create-task-model";

export interface ITask {
  id: string;
  title: string;
  categories: ITaskCategory[];
}

export interface ITaskCategory {
  id: string;
  title: string;
}

export type TCreateTaskPayload = z.infer<typeof createTaskSchema>;
