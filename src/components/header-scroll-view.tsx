import { Variables } from "@/constants/variables";
import { ScrollView, ScrollViewProps, View } from "react-native";

function HeaderScrollView({ children, ...rest }: ScrollViewProps ) {
  return (
    <ScrollView {...rest}
      contentContainerStyle={{
        paddingTop: Variables.headerHeight + Variables.headerDistance,
      }}
    >
      <View>{children}</View>
    </ScrollView>
  );
}


export default HeaderScrollView;
