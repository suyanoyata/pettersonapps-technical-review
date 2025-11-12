import { Timestamp } from "firebase/firestore";
import { z } from "zod";
import { MAX_TAG_LENGTH } from "~/features/_shared/constants";

export const taskTagModel = z
  .string()
  .max(MAX_TAG_LENGTH, "Tag name is too long");

export const taskStatusEnum = z.enum(["Completed", "Uncompleted"]).nullable();

export const taskModel = z.object({
  id: z.string(),
  title: z.string(),
  tags: z.array(taskTagModel),
  description: z.string().nullable().optional(),
  status: taskStatusEnum,
  untilDate: z
    .instanceof(Timestamp)
    .transform((timestamp) => timestamp.toDate())
    .nullable(),
  createdAt: z
    .instanceof(Timestamp)
    .transform((timestamp) => timestamp.toDate())
});
