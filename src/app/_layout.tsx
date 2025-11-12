import "../../global.css";

import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider
} from "@react-navigation/native";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { SplashScreen, Stack } from "expo-router";

import { HeroUINativeProvider, useThemeColor } from "heroui-native";
import { useEffect, useState } from "react";
import { useColorScheme } from "react-native";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import { KeyboardProvider } from "react-native-keyboard-controller";
import {
  configureReanimatedLogger,
  ReanimatedLogLevel
} from "react-native-reanimated";
import { useAuth } from "~/features/auth/hooks/use-auth";
import { TaskDetailsMenu } from "~/features/tasks/components/task-details/task-details-menu";

configureReanimatedLogger({
  level: ReanimatedLogLevel.error
});

SplashScreen.preventAutoHideAsync();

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

  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      setTimeout(() => {
        SplashScreen.hideAsync();
        // wait for fade animation to finish in background
      }, 500);
    }
  }, [isLoading]);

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
                <Stack.Protected guard={!!user?.uid}>
                  <Stack.Screen
                    options={{ title: "Home", animation: "fade" }}
                    name="(tabs)"
                  />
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
                </Stack.Protected>
                <Stack.Protected guard={!user?.uid}>
                  <Stack.Screen
                    options={{
                      animation: "fade"
                    }}
                    name="(auth)"
                  />
                </Stack.Protected>
              </Stack>
            </HeroUINativeProvider>
          </QueryClientProvider>
        </KeyboardProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
