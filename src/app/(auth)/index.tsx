import { router } from "expo-router";
import { Button } from "heroui-native";
import { View } from "react-native";

export default function AuthView() {
  return (
    <View className="justify-end flex-1 pb-safe-offset-8 mx-4 gap-2">
      <Button onPress={() => router.push("/(auth)/sign-in")}>Sign In</Button>
      <Button
        onPress={() => router.push("/(auth)/sign-up")}
        variant="secondary"
      >
        Sign Up
      </Button>
    </View>
  );
}
