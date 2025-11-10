import { router } from "expo-router";
import { Button } from "heroui-native";

import { Plus as _Plus } from "lucide-react-native";
import { withUniwind } from "uniwind";

const Plus = withUniwind(_Plus);

export const CreateTaskFloatingButton = () => {
  return (
    <Button
      isIconOnly
      onPress={() => router.push("/create-task-view")}
      className="absolute z-20 bottom-4 right-4 rounded-full size-14"
    >
      <Plus className="text-white" />
    </Button>
  );
};
