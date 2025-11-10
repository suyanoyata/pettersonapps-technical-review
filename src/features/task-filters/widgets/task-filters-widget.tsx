// TODO: debounce setSearchQuery func

import { TextField, useThemeColor } from "heroui-native";
import { Search } from "lucide-react-native";
import { View } from "react-native";

import { ICON_SIZE } from "~/features/_shared/constants";

import { TaskStatusFilterComponent } from "~/features/task-filters/components/task-status-filter-component";
import { TaskTagsFilterComponent } from "~/features/task-filters/components/task-tags-filter-component";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export const TaskFiltersWidget = () => {
  const iconColor = useThemeColor("field-placeholder");

  const { setSearchQuery, taskFilters } = useTaskStore();

  return (
    <View>
      <TextField className="mx-2 mt-2">
        <TextField.Input
          value={taskFilters.query}
          onChangeText={setSearchQuery}
          placeholder="Search..."
          className="h-11"
        >
          <TextField.InputStartContent>
            <Search size={ICON_SIZE} color={iconColor} />
          </TextField.InputStartContent>
        </TextField.Input>
      </TextField>
      <View className="flex-row gap-1 m-2 mb-0">
        <TaskStatusFilterComponent />
        <TaskTagsFilterComponent />
      </View>
    </View>
  );
};
