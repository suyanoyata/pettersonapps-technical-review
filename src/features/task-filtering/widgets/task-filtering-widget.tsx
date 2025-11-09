// TODO: refactor-split

import { Button, useThemeColor } from "heroui-native";
import { Check, ChevronDown } from "lucide-react-native";

import { View } from "react-native";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "~/features/_shared/components/dropdown-menu";

import { availableStatusFilters } from "~/features/task-filtering/constants/available-status-filters";

import { useRecentTags } from "~/features/tasks/hooks/use-recent-tags";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export const TaskFilteringWidget = () => {
  const { taskFilters, setTaskStatusFilter, addFilterTag, removeFilterTag } =
    useTaskStore();

  const foreground = useThemeColor("foreground");
  const accent = useThemeColor("accent");

  const tags = useRecentTags();

  return (
    <View className="flex-row gap-1 m-2 mb-0">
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
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button
            isDisabled={tags.length === 0}
            size="sm"
            className="self-start dark:bg-surface-tertiary/50"
            variant="secondary"
          >
            <ChevronDown color={accent} size={18} />
            <Button.Label>
              {taskFilters.tags.length !== 0
                ? `${taskFilters.tags.length} tags`
                : "Tags"}
            </Button.Label>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {tags.map((tag) => (
            <DropdownMenuItem
              icon={
                taskFilters.tags.includes(tag) && (
                  <Check size={18} color={foreground} />
                )
              }
              onPress={() => {
                if (taskFilters.tags.includes(tag)) {
                  removeFilterTag(tag);
                } else {
                  addFilterTag(tag);
                }
              }}
              key={tag}
              label={tag}
            />
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </View>
  );
};
