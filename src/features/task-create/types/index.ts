import type { z } from "zod";
import type { createTaskSchema } from "~/features/task-create/models/create-task-model";

export type TCreateTaskPayload = z.infer<typeof createTaskSchema>;
