import { BlurView } from "expo-blur";
import { Chip, Dialog } from "heroui-native";
import { Plus } from "lucide-react-native";

import { useFormContext } from "react-hook-form";

import { KeyboardAvoidingView } from "react-native-keyboard-controller";

import { CreateTagsDialogContent } from "~/features/tasks/components/create-task-tags/create-tags-dialog-content";

import type { TCreateTaskPayload } from "~/features/tasks/types";

export const CreateTagsDialogTrigger = () => {
  const form = useFormContext<TCreateTaskPayload>();

  return (
    <Dialog>
      <Dialog.Trigger asChild>
        <Chip>
          <Chip.Label>Add</Chip.Label>
          <Plus color="white" size={18} />
        </Chip>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-transparent">
          <BlurView className="absolute top-0 left-0 w-full h-screen" />
        </Dialog.Overlay>
        <KeyboardAvoidingView behavior="padding">
          <CreateTagsDialogContent formContext={form} />
        </KeyboardAvoidingView>
      </Dialog.Portal>
    </Dialog>
  );
};
