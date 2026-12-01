import HeaderScrollView from "@/components/header-scroll-view";
import { Image, Text, View } from "react-native";

const YourApp = () => {
  return (
    <HeaderScrollView style={{ borderWidth: 1, borderColor: "red" }}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Try editing me! 🎉</Text>
        <Image
          source={{
            uri: "https://reactnative.dev/docs/assets/p_cat2.png",
          }}
          style={{ width: 200, height: 200 }}
        />
      </View>
    </HeaderScrollView>
  );
};

export default YourApp;
