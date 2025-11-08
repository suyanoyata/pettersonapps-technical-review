import { Stack } from "expo-router";

export default function ModalLayout() {
  return (
    <Stack>
      <Stack.Screen
        options={{
          title: "New Task",
          headerShadowVisible: false
        }}
        name="create-task-view"
      />
    </Stack>
  );
}
