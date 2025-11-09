import type { UseQueryResult } from "@tanstack/react-query";

import { useQuery } from "@tanstack/react-query";
import { queries } from "~/features/_shared/api";
import type { Task } from "~/features/tasks/types";
import type { TaskNotFoundError } from "~/features/tasks/types/errors";

export function useTaskQuery(id: string) {
  return useQuery(queries.tasks.get(id)) as UseQueryResult<
    Task,
    TaskNotFoundError
  >;
}
