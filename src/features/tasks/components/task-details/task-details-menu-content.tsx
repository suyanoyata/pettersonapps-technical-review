import { router } from "expo-router";
import { useSelect, useThemeColor } from "heroui-native";
import { Pencil, Trash2 } from "lucide-react-native";

import React from "react";

import { queries } from "~/features/_shared/api";
import { DropdownMenuItem } from "~/features/_shared/components/dropdown-menu";
import { ICON_SIZE } from "~/features/_shared/constants";
import { useDeleteTask } from "~/features/tasks/api/mutations/use-delete-task";

import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export const TaskDetailsMenuContent = () => {
  const destructive = useThemeColor("danger-soft-foreground");
  const foreground = useThemeColor("foreground");

  const { onOpenChange } = useSelect();

  const { currentTaskId } = useTaskStore();

  const { mutate } = useDeleteTask({
    onSuccess: (_data, _vars, _onMutate, ctx) => {
      ctx.client.removeQueries({
        queryKey: queries.tasks.get(currentTaskId).queryKey
      });

      ctx.client.refetchQueries({
        queryKey: queries.tasks.list().queryKey
      });

      router.back();
    }
  });

  return (
    <React.Fragment>
      <DropdownMenuItem
        label="Edit details"
        icon={<Pencil color={foreground} size={ICON_SIZE} />}
      />
      <DropdownMenuItem
        onPress={() => {
          mutate(currentTaskId);
          onOpenChange(false);
        }}
        icon={<Trash2 color={destructive} size={ICON_SIZE} />}
        label="Delete"
        titleClassName="text-danger-soft-foreground"
      />
    </React.Fragment>
  );
};
