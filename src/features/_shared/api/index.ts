import { mergeQueryKeys } from "@lukemorales/query-key-factory";
import { taskQueries } from "~/features/tasks/api";

export const queries = mergeQueryKeys(taskQueries);
