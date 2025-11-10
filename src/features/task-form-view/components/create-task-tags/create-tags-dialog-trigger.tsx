import { BlurView } from "expo-blur";
import { Chip, Dialog } from "heroui-native";
import { Plus } from "lucide-react-native";

import { useFormContext } from "react-hook-form";

import { KeyboardAvoidingView } from "react-native-keyboard-controller";
import { ICON_SIZE } from "~/features/_shared/constants";

import { CreateTagsDialogContent } from "~/features/task-form-view/components/create-task-tags/create-tags-dialog-content";

import type { TCreateTaskPayload } from "~/features/task-form-view/types";

import { useRecentTags } from "~/features/tasks/hooks/use-recent-tags";

export const CreateTagsDialogTrigger = () => {
  const form = useFormContext<TCreateTaskPayload>();

  useRecentTags();

  return (
    <Dialog>
      <Dialog.Trigger asChild>
        <Chip>
          <Chip.Label>Add</Chip.Label>
          <Plus color="white" size={ICON_SIZE} />
        </Chip>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-transparent">
          <BlurView className="absolute top-0 left-0 w-full h-screen" />
        </Dialog.Overlay>
        <KeyboardAvoidingView
          behavior="position"
          enabled={true}
          keyboardVerticalOffset={80}
        >
          <CreateTagsDialogContent formContext={form} />
        </KeyboardAvoidingView>
      </Dialog.Portal>
    </Dialog>
  );
};
