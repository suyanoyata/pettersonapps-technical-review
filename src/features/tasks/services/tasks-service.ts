import { onAuthStateChanged } from "@firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  type QueryFieldFilterConstraint,
  type QueryOrderByConstraint,
  query,
  setDoc,
  Timestamp,
  where
} from "firebase/firestore";

import { z } from "zod";

import { auth, firestore } from "~/features/_shared/lib/firebase";

import type { TCreateTaskPayload } from "~/features/task-form-view/types";
import { taskModel } from "~/features/tasks/models/task-model";

import type { Task } from "~/features/tasks/types";

import { TaskNotFoundError } from "~/features/tasks/types/errors";

import type { TaskFilters } from "~/features/tasks/types/task-filters";

class TasksService {
  private currentUserId: string | null = null;

  constructor() {
    onAuthStateChanged(auth, (user) => {
      this.currentUserId = user?.uid ?? null;
    });
  }

  public async create(data: TCreateTaskPayload) {
    return await addDoc(
      collection(firestore, `/users/${this.currentUserId}/tasks`),
      {
        ...data,
        status: "Uncompleted",
        untilDate: data.untilDate && Timestamp.fromDate(data.untilDate),
        createdAt: Timestamp.fromDate(new Date())
      }
    );
  }
  public async edit(id: Task["id"], data: TCreateTaskPayload) {
    return await setDoc(
      doc(firestore, `users/${this.currentUserId}/tasks`, id),
      data,
      {
        merge: true
      }
    );
  }
  public async list(filters?: TaskFilters) {
    const constraints: (QueryOrderByConstraint | QueryFieldFilterConstraint)[] =
      [orderBy("createdAt", "desc")];

    if (filters?.status) {
      constraints.push(where("status", "==", filters.status));
    }

    if (filters?.tags && filters?.tags.length !== 0) {
      constraints.push(where("tags", "array-contains-any", filters.tags));
    }

    const q = query(
      collection(firestore, `users/${this.currentUserId}/tasks`),
      ...constraints
    );

    const snapshot = await getDocs(q);

    const _data: Record<string, unknown>[] = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    let data = z.array(taskModel).parse(_data);

    if (filters?.query?.trim()) {
      const term = filters.query.toLowerCase();

      data = data.filter(
        (task) =>
          String(task.title).toLowerCase().includes(term) ||
          String(task.description).toLowerCase().includes(term)
      );
    }

    if (filters?.tags?.length) {
      data = data.filter((task) =>
        filters.tags.every((tag) => task.tags.includes(tag))
      );
    }

    return data.sort((a, b) => {
      if (a.status === "Completed") return 1;
      if (b.status === "Completed") return -1;

      return 0;
    });
  }
  public async getById(id: Task["id"]) {
    const snapshot = await getDoc(
      doc(firestore, `users/${this.currentUserId}/tasks`, id)
    );

    if (!snapshot.exists()) {
      throw new TaskNotFoundError("This task does not exist");
    }

    const data = taskModel.parse({ id: snapshot.id, ...snapshot.data() });

    return data;
  }
  public async deleteById(id: Task["id"]) {
    return await deleteDoc(
      doc(firestore, `users/${this.currentUserId}/tasks`, id)
    );
  }
  public async changeStatus(id: Task["id"], status: TaskFilters["status"]) {
    await setDoc(
      doc(firestore, `users/${this.currentUserId}/tasks`, id),
      {
        status
      },
      {
        merge: true
      }
    );

    return true;
  }
}

export const tasksService = new TasksService();
