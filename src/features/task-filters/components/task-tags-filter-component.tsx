import { Button, useThemeColor } from "heroui-native";
import { Check, ChevronDown } from "lucide-react-native";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "~/features/_shared/components/dropdown-menu";
import { ICON_SIZE } from "~/features/_shared/constants";

import { useRecentTags } from "~/features/tasks/hooks/use-recent-tags";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export const TaskTagsFilterComponent = () => {
  const { taskFilters, addFilterTag, removeFilterTag } = useTaskStore();

  const foreground = useThemeColor("foreground");
  const accent = useThemeColor("accent");

  const tags = useRecentTags();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button
          isDisabled={tags.length === 0}
          size="sm"
          className="self-start dark:bg-surface-tertiary/50"
          variant="secondary"
        >
          <ChevronDown color={accent} size={ICON_SIZE} />
          <Button.Label>
            {taskFilters.tags.length !== 0
              ? `${taskFilters.tags.length} tags`
              : "Tags"}
          </Button.Label>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent scrollable>
        {tags.map((tag) => (
          <DropdownMenuItem
            icon={
              taskFilters.tags.includes(tag) && (
                <Check size={ICON_SIZE} color={foreground} />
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
  );
};
