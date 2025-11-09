import { View } from "react-native";

import { CreateTaskFloatingButton } from "~/features/task-create/components/create-task-float-button";
import { TaskFilteringWidget } from "~/features/task-filtering/widgets/task-filtering-widget";
import { TaskListView } from "~/features/tasks/ui/tasks-list-view";

export default function Tasks() {
  return (
    <View className="flex-1">
      <CreateTaskFloatingButton />
      <TaskFilteringWidget />
      <TaskListView />
    </View>
  );
}
