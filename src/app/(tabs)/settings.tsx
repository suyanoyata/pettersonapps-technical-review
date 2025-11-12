import { signOut } from "@firebase/auth";
import { Button } from "heroui-native";
import { View } from "react-native";
import { auth } from "~/features/_shared/lib/firebase";

export default function Profile() {
  return (
    <View className="m-2 flex-1">
      <Button
        className="mt-auto"
        variant="destructive-soft"
        onPress={() => {
          signOut(auth);
        }}
      >
        Sign Out
      </Button>
    </View>
  );
}
