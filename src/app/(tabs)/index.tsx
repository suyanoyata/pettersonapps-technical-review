import { View } from "react-native";
import { TaskFiltersWidget } from "~/features/task-filters/widgets/task-filters-widget";
import { CreateTaskFloatingButton } from "~/features/task-form-view/components/create-task-float-button";
import { TaskListView } from "~/features/tasks/ui/tasks-list-view";

export default function Tasks() {
  return (
    <View className="flex-1">
      <CreateTaskFloatingButton />
      <TaskFiltersWidget />
      <TaskListView />
    </View>
  );
}
