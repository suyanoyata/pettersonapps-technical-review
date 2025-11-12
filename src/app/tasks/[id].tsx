import { LinearGradient } from "expo-linear-gradient";

import { router, useLocalSearchParams } from "expo-router";

import { Chip, ScrollShadow } from "heroui-native";
import moment from "moment";

import { useEffect } from "react";

import { Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import Animated, { FadeIn } from "react-native-reanimated";

import { LoadingIndicator } from "~/features/_shared/components/loading-indicator";
import { useTaskQuery } from "~/features/tasks/api/use-task-query";
import { TaskDetailsStatusButton } from "~/features/tasks/components/task-details/task-details-status-button";

import { useTaskStore } from "~/features/tasks/lib/use-task-store";

export default function TaskByIdView() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { setCurrentTaskId, addFilterTag, taskFilters } = useTaskStore();

  useEffect(() => {
    setCurrentTaskId(id);

    return () => {
      setCurrentTaskId("");
    };
  }, [id, setCurrentTaskId]);

  const { data, isPending, error, isError } = useTaskQuery(id);

  if (isPending) {
    return <LoadingIndicator />;
  }

  if (isError || !data) {
    if (error.code === "NOT_FOUND") {
      return (
        <View className="flex-1 items-center justify-center mx-8">
          <Text className="text-foreground text-lg font-semibold">
            Task not found
          </Text>
          <Text className="text-foreground/70 text-sm mt-2 text-center">
            The task you&apos;re looking for doesn&apos;t exist or may have been
            deleted.
          </Text>
        </View>
      );
    }

    return (
      <View className="flex-1 items-center justify-center">
        <Text className="text-foreground">
          Couldn&apos;t load this task. Try again later.
        </Text>
      </View>
    );
  }

  const localizedDate = `${moment(data.untilDate).format("L LTS")} (${moment(data.untilDate).fromNow()})`;

  return (
    <Animated.View entering={FadeIn} className="p-2 flex-1 bg-background">
      <Text className="text-foreground text-3xl font-extrabold">
        {data.title}
      </Text>
      {data.status === "Uncompleted" && data.untilDate && (
        <Text className="text-foreground/50 font-medium mt-1">
          Task due: {localizedDate}
        </Text>
      )}
      <View className="flex-row gap-1 mt-2 flex-wrap">
        {data.tags.map((tag) => (
          <Chip
            onPress={() => {
              if (!taskFilters.tags.includes(tag)) {
                addFilterTag(tag);
              }

              router.back();
            }}
            variant="soft"
            key={tag}
          >
            {tag}
          </Chip>
        ))}
      </View>
      <ScrollShadow
        LinearGradientComponent={LinearGradient}
        className="mt-2 flex-1"
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text className="text-foreground">{data.description}</Text>
        </ScrollView>
      </ScrollShadow>
      <TaskDetailsStatusButton />
    </Animated.View>
  );
}
