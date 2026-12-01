import { Colors } from "@/constants/colors";
import { NativeTabs } from "expo-router/native-tabs";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <View style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]}>
        <View style={{ height: 30, backgroundColor: Colors.background }}>
          <Text>My App</Text>
        </View>
      </SafeAreaView>

      <NativeTabs iconColor={{ default: "gray", selected: "blue" }}>
        <NativeTabs.Trigger name="(routes)/index">
          <NativeTabs.Trigger.Icon
            src={require("@/assets/icons/routes/routes.png")}
            renderingMode="template"
          />
          <NativeTabs.Trigger.Label>Routes</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="(routes)/index2">
          <NativeTabs.Trigger.Icon
            src={require("@/assets/icons/settings/settings.png")}
            renderingMode="template"
          />
          <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </View>
  );
}
