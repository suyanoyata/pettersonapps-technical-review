import { Stack } from "expo-router";

export default function ModalLayout() {
  return (
    <Stack>
      <Stack.Screen
        options={{
          title: "Edit Task",
          headerShadowVisible: false
        }}
        name="edit-task-view"
      />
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
