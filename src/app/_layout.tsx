import "../../global.css";

import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider
} from "@react-navigation/native";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Stack } from "expo-router";

import { HeroUINativeProvider, useThemeColor } from "heroui-native";
import { useState } from "react";
import { useColorScheme } from "react-native";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import {
  configureReanimatedLogger,
  ReanimatedLogLevel
} from "react-native-reanimated";

import { TaskDetailsMenu } from "~/features/tasks/components/task-details/task-details-menu";

configureReanimatedLogger({
  level: ReanimatedLogLevel.error
});

export default function RootLayout() {
  const theme = useColorScheme();

  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            retry: false
          }
        }
      })
  );

  const foreground = useThemeColor("foreground");

  return (
    <GestureHandlerRootView className="flex-1">
      <ThemeProvider value={theme === "light" ? DefaultTheme : DarkTheme}>
        <KeyboardProvider>
          <QueryClientProvider client={client}>
            <HeroUINativeProvider>
              <Stack
                screenOptions={{
                  headerShown: false,
                  headerShadowVisible: false,
                  headerBackButtonDisplayMode: "generic",
                  headerTintColor: foreground
                }}
              >
                <Stack.Screen options={{ title: "Home" }} name="(tabs)" />
                <Stack.Screen
                  options={{ presentation: "modal" }}
                  name="(modal)"
                />
                <Stack.Screen
                  name="tasks/[id]"
                  options={{
                    headerShown: true,
                    title: "Task",
                    headerRight: TaskDetailsMenu
                  }}
                />
              </Stack>
            </HeroUINativeProvider>
          </QueryClientProvider>
        </KeyboardProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
