import type { z } from "zod";
import type { createTaskSchema } from "~/features/task-form-view/models/create-task-model";

export type TCreateTaskPayload = z.infer<typeof createTaskSchema>;
