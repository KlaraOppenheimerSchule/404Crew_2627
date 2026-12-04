import HeaderScrollView from "@/components/header-scroll-view";
import { Text } from "react-native";

const YourApp = () => {
  return (
    <HeaderScrollView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Try scrolling me! 🎉</Text>
    </HeaderScrollView>
  );
};

export default YourApp;
