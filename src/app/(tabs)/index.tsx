import { Tabs, TextField } from "heroui-native";
import { useState } from "react";

import { View } from "react-native";

import { CreateTaskFloatingButton } from "~/features/tasks/components/create-task-float-button";

import { TaskListView } from "~/features/tasks/ui/tasks-list-view";

export default function Tasks() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");

  return (
    <View className="mx-4 flex-1">
      <CreateTaskFloatingButton />
      <TextField>
        <TextField.Input className="w-full mt-4" placeholder="Search..." />
      </TextField>
      <Tabs
        className="mt-2"
        value={selectedFilter}
        onValueChange={setSelectedFilter}
      >
        <Tabs.List>
          <Tabs.Indicator />
          <Tabs.Trigger value="all">
            <Tabs.Label>All</Tabs.Label>
          </Tabs.Trigger>
          <Tabs.Trigger value="completed">
            <Tabs.Label>Completed</Tabs.Label>
          </Tabs.Trigger>
        </Tabs.List>
      </Tabs>
      <TaskListView />
    </View>
  );
}
