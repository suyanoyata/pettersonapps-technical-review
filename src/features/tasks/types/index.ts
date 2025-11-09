import type { z } from "zod";

import type { taskModel } from "~/features/tasks/models/task-model";

export type Task = z.infer<typeof taskModel>;

export type ITaskTag = string;
