import { Chip, useThemeColor } from "heroui-native";
import { X } from "lucide-react-native";

import { useFormContext, useWatch } from "react-hook-form";

import { Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { ICON_SIZE } from "~/features/_shared/constants";

import { CreateTagsDialogTrigger } from "~/features/task-form-view/components/create-task-tags/create-tags-dialog-trigger";

import type { TCreateTaskPayload } from "~/features/task-form-view/types";

export const CreateTaskTagsMenu = () => {
  const { setValue } = useFormContext<TCreateTaskPayload>();

  const tags = useWatch<TCreateTaskPayload, "tags">({ name: "tags" });

  const chipTextColor = useThemeColor("accent");

  const removeItem = (val: string) => {
    if (tags.length === 1) {
      return setValue("tags", []);
    }

    setValue(
      "tags",
      tags.filter((cur) => cur !== val)
    );
  };

  return (
    <View>
      <Text className="text-foreground mb-1 text-base font-medium">Tags</Text>
      <ScrollView
        contentContainerClassName="gap-1"
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        <CreateTagsDialogTrigger />
        {tags.map((tag) => (
          <Chip key={tag} variant="secondary" onPress={() => removeItem(tag)}>
            <Chip.Label>{tag}</Chip.Label>
            <X color={chipTextColor} size={ICON_SIZE} />
          </Chip>
        ))}
      </ScrollView>
    </View>
  );
};
