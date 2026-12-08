import HeaderScrollView from "@/components/header-scroll-view";
import { Text, View } from "react-native";

const YourApp = () => {
  return (
    <HeaderScrollView>
          <View
      style={{
        flex: 1,
        justifyContent: "flex-start",
        paddingLeft: 20,

      }}
    >
      <Text style= {{ fontSize: 20 }}>Meine Strecken</Text>
    </View>
    </HeaderScrollView>
  );

};

export default YourApp;
