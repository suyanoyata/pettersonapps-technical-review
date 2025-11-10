import { useQuery } from "@tanstack/react-query";

import { Text, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

import { queries } from "~/features/_shared/api";

import { LoadingIndicator } from "~/features/_shared/components/loading-indicator";
import { useAuth } from "~/features/auth/hooks/use-auth";

import { TaskItemComponent } from "~/features/tasks/components/task-item-component";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";

import type { Task } from "~/features/tasks/types";

const renderItem = ({ item }: { item: Task }) => {
  return <TaskItemComponent task={item} />;
};

export const TaskListView = () => {
  const { taskFilters } = useTaskStore();
  const { user } = useAuth();

  const { data, isPending } = useQuery({
    ...queries.tasks.list(taskFilters),
    enabled: !!user?.uid
  });

  if (isPending) {
    return <LoadingIndicator />;
  }

  return (
    <FlatList
      ListEmptyComponent={
        <View className="items-center justify-center flex-1">
          <Text className="text-foreground">No tasks to display</Text>
        </View>
      }
      className="p-2 flex-1"
      ListFooterComponent={<View className="h-1" />}
      contentContainerClassName="gap-2 flex-1"
      data={data}
      renderItem={renderItem}
    />
  );
};
