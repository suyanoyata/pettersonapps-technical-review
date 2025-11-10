import {
  Button,
  Chip,
  Dialog,
  TextField,
  useDialog,
  useThemeColor
} from "heroui-native";

import { useState } from "react";

import type { UseFormReturn } from "react-hook-form";

import { Text, View } from "react-native";
import type { TCreateTaskPayload } from "~/features/task-form-view/types";
import { useRecentTags } from "~/features/tasks/hooks/use-recent-tags";

const RecentTagsComponent = ({
  recentTags,
  addTag,
  onOpenChange
}: {
  recentTags: string[];
  addTag: (val: string) => void;
  onOpenChange: (val: boolean) => void;
}) => {
  if (recentTags.length === 0) return null;

  return (
    <View className="gap-2">
      <Text className="text-foreground font-medium">
        Or you can use one of the recently used
      </Text>
      <View className="flex-row gap-1">
        {recentTags.map((tag) => (
          <Chip
            layout={null}
            key={tag}
            variant="soft"
            onPress={() => {
              addTag(tag);
              onOpenChange(false);
            }}
          >
            {tag}
          </Chip>
        ))}
      </View>
    </View>
  );
};

export const CreateTagsDialogContent = ({
  formContext
}: {
  formContext: UseFormReturn<TCreateTaskPayload>;
}) => {
  // because dialog content is outside of form context we have to pass it as a prop
  const { setValue, getValues, watch } = formContext;

  const [tag, setTag] = useState("");

  const themeColorSurfaceSecondary = useThemeColor("surface-secondary");
  const themeColorMuted = useThemeColor("muted");

  const { onOpenChange } = useDialog();

  const tags = watch("tags");

  const _recentTags = useRecentTags();

  const recentTags = _recentTags
    .slice(0, 3)
    .filter((val) => !tags.includes(val));

  const addTag = (val: string) => {
    setValue("tags", [val, ...getValues("tags")]);
  };

  const customTextValueIsTaken = tags.includes(tag);

  return (
    <Dialog.Content className="pt-4 gap-2 dark:bg-background-tertiary">
      <Dialog.Close className="ml-auto mb-1" />
      <Dialog.Title className="absolute top-3 left-6 font-bold">
        Type the tag name
      </Dialog.Title>
      <TextField isInvalid={customTextValueIsTaken}>
        <TextField.Input
          value={tag}
          onChangeText={setTag}
          placeholder="Example: Important, Home"
          colors={{
            blurBackground: themeColorSurfaceSecondary,
            focusBackground: themeColorSurfaceSecondary
          }}
          selectionColor={themeColorMuted}
        />
        <TextField.ErrorMessage>
          You&apos;ve already added this tag.
        </TextField.ErrorMessage>
      </TextField>
      <Dialog.Close asChild>
        <Button
          skipLayoutAnimation
          isDisabled={customTextValueIsTaken || !tag}
          onPress={() => {
            setTag("");
            addTag(tag);
          }}
        >
          Add
        </Button>
      </Dialog.Close>
      <RecentTagsComponent
        recentTags={recentTags}
        addTag={addTag}
        onOpenChange={onOpenChange}
      />
    </Dialog.Content>
  );
};
