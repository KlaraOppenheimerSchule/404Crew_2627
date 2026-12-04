import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { Platform, ScrollView, ScrollViewProps, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function HeaderScrollView({ children, ...rest }: ScrollViewProps) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      {...rest}
      overScrollMode="always"
      bounces={true}
      decelerationRate={0.998}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop:
          Variables.headerHeight +
          Variables.headerDistance +
          (Platform.OS === "android" ? insets.top : 0),
        paddingHorizontal: Variables.viewMargins,
        paddingBottom: Variables.headerDistance,
      }}
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: Colors.background }}
    >
      <View>{children}</View>
    </ScrollView>
  );
}

export default HeaderScrollView;
