import { NativeTabs } from "expo-router/native-tabs";

export default function RootLayout() {
  return (
    <NativeTabs iconColor={{ default: "gray", selected: "blue" }}>
      <NativeTabs.Trigger name="index">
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
  );
}
