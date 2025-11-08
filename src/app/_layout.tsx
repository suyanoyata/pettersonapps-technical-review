import "../../global.css";

import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider
} from "@react-navigation/native";

import { Stack } from "expo-router";

import { HeroUINativeProvider } from "heroui-native";

import { useColorScheme } from "react-native";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";

import {
  configureReanimatedLogger,
  ReanimatedLogLevel
} from "react-native-reanimated";

configureReanimatedLogger({
  level: ReanimatedLogLevel.error
});

export default function RootLayout() {
  const theme = useColorScheme();

  return (
    <GestureHandlerRootView className="flex-1">
      <ThemeProvider value={theme === "light" ? DefaultTheme : DarkTheme}>
        <KeyboardProvider>
          <HeroUINativeProvider>
            <Stack
              screenOptions={{
                headerShown: false
              }}
            >
              <Stack.Screen
                options={{ presentation: "modal" }}
                name="(modal)"
              />
            </Stack>
          </HeroUINativeProvider>
        </KeyboardProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
