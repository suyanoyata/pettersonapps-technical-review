import { Button, useThemeColor } from "heroui-native";
import { Check, ChevronDown } from "lucide-react-native";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "~/features/_shared/components/dropdown-menu";

import { availableStatusFilters } from "~/features/task-filters/constants/available-status-filters";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export const TaskStatusFilterComponent = () => {
  const { taskFilters, setTaskStatusFilter } = useTaskStore();

  const foreground = useThemeColor("foreground");
  const accent = useThemeColor("accent");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button
          size="sm"
          className="self-start dark:bg-surface-tertiary/50"
          variant="secondary"
        >
          <ChevronDown color={accent} size={18} />
          <Button.Label>{taskFilters.status ?? "Status"}</Button.Label>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {availableStatusFilters.map((status) => (
          <DropdownMenuItem
            icon={
              status.value === taskFilters.status && (
                <Check size={18} color={foreground} />
              )
            }
            onPress={() => {
              setTaskStatusFilter(status.value);
            }}
            key={status.value}
            label={status.label}
          />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
