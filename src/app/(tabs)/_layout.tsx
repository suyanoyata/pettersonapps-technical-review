import { Tabs } from "expo-router";
import { useThemeColor } from "heroui-native";
import { ClipboardList, Cog } from "lucide-react-native";

export default function TabsView() {
  const focusColor = useThemeColor("accent");

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: focusColor,
        tabBarStyle: {
          borderTopWidth: 0
        },
        headerShadowVisible: false
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "My Tasks",
          tabBarIcon: ({ color }) => <ClipboardList color={color} />
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ color }) => <Cog color={color} />
        }}
      />
    </Tabs>
  );
}
