import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { BlurTargetView, BlurView } from "expo-blur";
import { NativeTabs } from "expo-router/native-tabs";
import { useRef, type ComponentRef } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  const blurTargetRef = useRef<ComponentRef<typeof View>>(null);
  return (
    <View style={{ flex: 1 }}>
      <BlurView
        style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 1 }}
        intensity={50}
        tint="light"
        blurMethod="dimezisBlurViewSdk31Plus"
        blurTarget={blurTargetRef}
      >
        <SafeAreaView edges={["top"]}>
          <View
            style={{
              height: Variables.headerHeight,
              flexDirection: "row",
              paddingLeft: Variables.defaultSpacing,
            }}
          >
            <Text
              style={{
                color: Colors.text,
                fontSize: Variables.headerFontSize,
              }}
            >
              STAU
            </Text>
            <Text
              style={{
                color: Colors.primary,
                fontSize: Variables.headerFontSize,
              }}
            >
              TRACKER
            </Text>
          </View>
          <View
            style={{
              height: 1,
              backgroundColor: Colors.border,
              marginLeft: 10,
              marginRight: 10,
            }}
          />
        </SafeAreaView>
      </BlurView>
      <BlurTargetView ref={blurTargetRef} style={{ flex: 1 }}>
        <NativeTabs
          iconColor={{ default: Colors.primary, selected: Colors.primary }}
        >
          <NativeTabs.Trigger name="(routes)">
            <NativeTabs.Trigger.Icon
              src={require("@/assets/icons/routes/routes.png")}
              renderingMode="template"
            />
            <NativeTabs.Trigger.Label>Routes</NativeTabs.Trigger.Label>
          </NativeTabs.Trigger>
          <NativeTabs.Trigger name="index2">
            <NativeTabs.Trigger.Icon
              src={require("@/assets/icons/settings/settings.png")}
              renderingMode="template"
            />
            <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
          </NativeTabs.Trigger>
        </NativeTabs>
      </BlurTargetView>
    </View>
  );
}
