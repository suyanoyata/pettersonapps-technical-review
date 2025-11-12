import DatePicker from "@react-native-community/datetimepicker";
import { Button, Popover, usePopover } from "heroui-native";

import { Calendar } from "lucide-react-native";
import { useState } from "react";

import { type UseFormReturn, useFormContext, useWatch } from "react-hook-form";

import { View } from "react-native";

import { ICON_SIZE } from "~/features/_shared/constants";

import type { TCreateTaskPayload } from "~/features/task-form-view/types";

const CreateTaskSelectDateContent = ({
  formContext: { setValue, watch }
}: {
  formContext: UseFormReturn<TCreateTaskPayload>;
}) => {
  const { onOpenChange } = usePopover();

  const formDate = watch("untilDate");

  const [localDate, setLocalDate] = useState(formDate ?? new Date());

  const changeUntilDate = (date: Date | null) => setValue("untilDate", date);

  return (
    <Popover.Content
      presentation="bottom-sheet"
      bottomSheetViewClassName="gap-2 p-0"
    >
      <DatePicker
        minimumDate={new Date()}
        onChange={(date) => {
          setLocalDate(new Date(date.nativeEvent.timestamp));
        }}
        style={{
          marginHorizontal: "auto"
        }}
        display="spinner"
        mode="datetime"
        value={localDate}
      />
      <View className="px-4 gap-2">
        <Button
          onPress={() => {
            changeUntilDate(localDate);

            onOpenChange(false);
          }}
        >
          Confirm
        </Button>
        {formDate && (
          <Button
            onPress={() => {
              changeUntilDate(null);

              onOpenChange(false);
            }}
            variant="destructive-soft"
          >
            Remove due date
          </Button>
        )}
      </View>
    </Popover.Content>
  );
};

export const CreateTaskSelectDate = () => {
  const form = useFormContext<TCreateTaskPayload>();

  const untilDate = useWatch<TCreateTaskPayload, "untilDate">({
    name: "untilDate"
  });

  return (
    <View className="flex-row gap-2 items-center">
      <Popover>
        <Popover.Trigger asChild>
          <Button className="text-left justify-between w-full">
            <Button.Label>
              {untilDate
                ? `Task due: ${untilDate?.toLocaleDateString()}`
                : "Set due date"}
            </Button.Label>
            <Calendar color="white" size={ICON_SIZE} />
          </Button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Overlay className="bg-black/50" />
          <CreateTaskSelectDateContent formContext={form} />
        </Popover.Portal>
      </Popover>
    </View>
  );
};
