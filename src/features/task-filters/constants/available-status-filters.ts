import type { TaskFilters } from "~/features/tasks/types/task-filters";

export const availableStatusFilters: {
  value: TaskFilters["status"];
  label: string;
}[] = [
  { label: "All", value: null },
  {
    label: "Completed",
    value: "Completed"
  },
  {
    label: "Uncompleted",
    value: "Uncompleted"
  }
];
