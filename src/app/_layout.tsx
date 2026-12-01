import { Colors } from "@/constants/colors";
import { BlurView } from "expo-blur";
import { NativeTabs } from "expo-router/native-tabs";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <View style={{ flex: 1 }}>
      <BlurView
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 1 }}
        intensity={50}
        tint="light"
      >
        <SafeAreaView edges={["top"]}>
          <View
            style={{
              height: 30,
              flexDirection: "row",
              paddingLeft: 10,
            }}
          >
            <Text style={{ color: Colors.text, fontSize: 20 }}>STAU</Text>
            <Text style={{ color: Colors.primary, fontSize: 20 }}>TRACKER</Text>
          </View>
        </SafeAreaView>
      </BlurView>

      <NativeTabs
        iconColor={{ default: Colors.navBarSelected, selected: Colors.primary }}
      >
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
