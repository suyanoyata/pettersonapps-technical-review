import { router } from "expo-router";

import { Card, Chip } from "heroui-native";
import moment from "moment";
import { Pressable as _Pressable, Text, View } from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition
} from "react-native-reanimated";
import { twMerge } from "tailwind-merge";
import { useTaskStore } from "~/features/tasks/lib/use-task-store";
import type { Task } from "~/features/tasks/types";

interface ITaskItemComponentProps {
  task: Task;
}

const Pressable = Animated.createAnimatedComponent(_Pressable);

export const TaskItemComponent = ({ task }: ITaskItemComponentProps) => {
  const status = useTaskStore((store) => store.taskFilters.status);

  const shouldApplyCompletedStyle =
    status !== "Completed" && task.status === "Completed";

  return (
    <Pressable
      entering={FadeIn.delay(150)}
      exiting={FadeOut}
      layout={LinearTransition.springify().damping(125).delay(75)}
      onPress={() => {
        router.push(`/tasks/${task.id}`);
      }}
    >
      <Card
        className={twMerge(
          "flex-row items-center gap-2",
          shouldApplyCompletedStyle && "opacity-50"
        )}
      >
        <View>
          {task.untilDate && task.status !== "Completed" && (
            <Text className="text-foreground/50 text-xs">
              {moment(task.untilDate).fromNow()}
            </Text>
          )}
          <Card.Title
            className={twMerge(
              "text-base",
              shouldApplyCompletedStyle && "line-through"
            )}
          >
            {task.title}
          </Card.Title>
          {task.tags.length !== 0 && (
            <View className="flex-row mt-2 gap-1 flex-wrap">
              {task.tags.map((tag) => (
                <Chip key={tag} variant="secondary" size="sm">
                  <Chip.Label>{tag}</Chip.Label>
                </Chip>
              ))}
            </View>
          )}
        </View>
      </Card>
    </Pressable>
  );
};
