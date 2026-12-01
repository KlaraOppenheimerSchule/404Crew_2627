import { Image, ScrollView, Text, View } from "react-native";

const YourApp = () => {
  return (
    <ScrollView>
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
    </ScrollView>
  );
};

export default YourApp;
