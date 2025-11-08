import { View } from "react-native";
import { FlatList } from "react-native-gesture-handler";

import { TaskItemComponent } from "~/features/tasks/components/task-item-component";

import type { ITask } from "~/features/tasks/types";

const tasks: ITask[] = [
  {
    id: "1",
    title: "Buy groceries",
    categories: [
      {
        id: "1",
        title: "Shopping"
      }
    ]
  }
];

const renderItem = ({ item }: { item: ITask }) => {
  return <TaskItemComponent task={item} />;
};

export const TaskListView = () => {
  return (
    <View className="my-2">
      <FlatList data={tasks} renderItem={renderItem} />
    </View>
  );
};
