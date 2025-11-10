import { produce } from "immer";

import { create } from "zustand";

import type { Task } from "~/features/tasks/types";
import type { TaskFilters } from "~/features/tasks/types/task-filters";

type TaskStore = {
  currentTaskId: Task["id"];
  setCurrentTaskId: (task: Task["id"]) => void;
  taskFilters: TaskFilters;
  setTaskStatusFilter: (status: TaskFilters["status"]) => void;
  addFilterTag: (tag: string) => void;
  removeFilterTag: (tag: string) => void;
  removeAllFilterTags: () => void;
  setSearchQuery: (str: string) => void;
};

export const useTaskStore = create<TaskStore>((set) => ({
  currentTaskId: "",
  setCurrentTaskId: (currentTaskId) => {
    set({ currentTaskId });
  },
  taskFilters: {
    status: null,
    tags: [],
    query: ""
  },
  removeFilterTag: (tag) => {
    set(
      produce((state: TaskStore) => {
        state.taskFilters.tags = state.taskFilters.tags.filter(
          (cur) => cur !== tag
        );
      })
    );
  },
  removeAllFilterTags: () =>
    set(
      produce((state: TaskStore) => {
        state.taskFilters.tags = [];
      })
    ),
  addFilterTag: (tag) => {
    set(
      produce((state: TaskStore) => {
        state.taskFilters.tags = [...state.taskFilters.tags, tag];
      })
    );
  },
  setTaskStatusFilter: (status) => {
    set(
      produce((state: TaskStore) => {
        state.taskFilters.status = status;
      })
    );
  },
  setSearchQuery: (str) => {
    set(
      produce((state: TaskStore) => {
        state.taskFilters.query = str;
      })
    );
  }
}));
