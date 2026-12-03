import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { ScrollView, ScrollViewProps, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function HeaderScrollView({ children, ...rest }: ScrollViewProps) {
  const insets = useSafeAreaInsets();
  return (
    <ScrollView
      {...rest}
      contentContainerStyle={{
        paddingTop:
          Variables.headerHeight + Variables.headerDistance + insets.top,
        paddingHorizontal: Variables.viewMargins,
      }}
      contentInsetAdjustmentBehavior="never"
      style={{ backgroundColor: Colors.background }}
    >
      <View>{children}</View>
    </ScrollView>
  );
}

export default HeaderScrollView;
