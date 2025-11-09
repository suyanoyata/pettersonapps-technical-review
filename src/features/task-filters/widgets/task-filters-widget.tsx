import { View } from "react-native";

import { TaskStatusFilterComponent } from "~/features/task-filters/components/task-status-filter-component";
import { TaskTagsFilterComponent } from "~/features/task-filters/components/task-tags-filter-component";

export const TaskFilteringWidget = () => {
  return (
    <View className="flex-row gap-1 m-2 mb-0">
      <TaskStatusFilterComponent />
      <TaskTagsFilterComponent />
    </View>
  );
};
