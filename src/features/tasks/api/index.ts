import { createQueryKeys } from "@lukemorales/query-key-factory";
import { tasksService } from "~/features/tasks/services/tasks-service";
import type { TaskFilters } from "~/features/tasks/types/task-filters";

export const taskQueries = createQueryKeys("tasks", {
  list: (filters?: TaskFilters) => ({
    queryKey: ["tasks", filters],
    queryFn: async () => {
      return await tasksService.list(filters);
    }
  }),
  get: (id: string) => ({
    queryKey: ["task", id],
    queryFn: async () => {
      return await tasksService.getById(id);
    }
  })
});
