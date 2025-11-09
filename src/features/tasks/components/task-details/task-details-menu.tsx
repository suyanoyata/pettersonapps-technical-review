import { useQuery } from "@tanstack/react-query";
import { useThemeColor } from "heroui-native";

import { CircleEllipsis } from "lucide-react-native";

import { TouchableOpacity } from "react-native";
import { queries } from "~/features/_shared/api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from "~/features/_shared/components/dropdown-menu";

import { TaskDetailsMenuContent } from "~/features/tasks/components/task-details/task-details-menu-content";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export const TaskDetailsMenu = () => {
  const foreground = useThemeColor("foreground");

  const { currentTaskId } = useTaskStore();

  const { isPending, data } = useQuery(queries.tasks.get(currentTaskId));

  if (isPending || !data) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <TouchableOpacity>
          <CircleEllipsis color={foreground} />
        </TouchableOpacity>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <TaskDetailsMenuContent />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
