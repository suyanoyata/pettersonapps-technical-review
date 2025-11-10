import { router } from "expo-router";
import { useThemeColor } from "heroui-native";
import { Pencil, Trash2 } from "lucide-react-native";

import React from "react";

import { DropdownMenuItem } from "~/features/_shared/components/dropdown-menu";
import { ICON_SIZE } from "~/features/_shared/constants";

import { useDeleteTask } from "~/features/tasks/api/mutations/use-delete-task";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export const TaskDetailsMenuContent = () => {
  const destructive = useThemeColor("danger-soft-foreground");
  const foreground = useThemeColor("foreground");

  const { currentTaskId } = useTaskStore();

  const { mutate } = useDeleteTask({
    onSuccess: (_data, _vars, _onMutate, ctx) => {
      ctx.client.invalidateQueries({
        queryKey: ["tasks", "list"],
        exact: false
      });

      router.back();
    }
  });

  return (
    <React.Fragment>
      <DropdownMenuItem
        label="Edit details"
        closeOnPress
        onPress={() => {
          router.push("/(modal)/edit-task-view");
        }}
        icon={<Pencil color={foreground} size={ICON_SIZE} />}
      />
      <DropdownMenuItem
        closeOnPress
        onPress={() => {
          mutate(currentTaskId);
        }}
        icon={<Trash2 color={destructive} size={ICON_SIZE} />}
        label="Delete"
        titleClassName="text-danger-soft-foreground"
      />
    </React.Fragment>
  );
};
