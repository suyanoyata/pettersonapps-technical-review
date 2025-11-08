import { Card, Checkbox, Chip } from "heroui-native";
import { View } from "react-native";

import type { ITask } from "~/features/tasks/types";

interface ITaskItemComponentProps {
  task: ITask;
}

export const TaskItemComponent = ({ task }: ITaskItemComponentProps) => {
  return (
    <Card className="flex-row items-baseline gap-2">
      <Checkbox isSelected />
      <View>
        <Card.Title>{task.title}</Card.Title>
        <View className="flex-row mt-2">
          {task.categories.map((category) => (
            <Chip key={category.id} color="warning">
              <Chip.Label>{category.title}</Chip.Label>
            </Chip>
          ))}
        </View>
      </View>
    </Card>
  );
};
