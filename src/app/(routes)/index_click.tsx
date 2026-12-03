import { routePropertyTypes } from "@/types/routeProperties";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const YourApp = () => {
  const { title } = useLocalSearchParams<{ title: string }>();
  const routeProperties = routePropertyTypes.find((r) => r.title === title);
  if (!routeProperties) return <Text>Route not found</Text>;
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Title: {routeProperties.title || "loading..."}</Text>
      <Text style={{ color: routeProperties.trafficLightColour }}>
        Title: {routeProperties.trafficLightColour}
      </Text>
      <Text>Time to arrive: {routeProperties.timeToArrive}</Text>
      <Text>Starting point: {routeProperties.startingPoint}</Text>
      <Text>End point: {routeProperties.endPoint}</Text>
      <Text>trafficStatus: {routeProperties.trafficStatus}</Text>
    </View>
  );
};

export default YourApp;
