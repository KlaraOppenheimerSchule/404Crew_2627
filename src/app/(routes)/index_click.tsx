import HeaderScrollView from "@/components/header-scroll-view";
import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { routePropertyTypes } from "@/types/routeProperties";
import { router, useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, Text, View, StyleSheet } from "react-native";

const YourApp = () => {
  const { title } = useLocalSearchParams<{ title: string }>();
  const routeProperties = routePropertyTypes.find((r) => r.title === title);
  if (!routeProperties) return <Text>Route not found</Text>;
  return (
    <HeaderScrollView>
      <View style={{ gap: 10 }}>
        <View
          style={{
            borderWidth: 4,
            borderColor: "yellow",
            minHeight: Variables.backButtonHitbox,
            justifyContent: "center",
          }}
        >
          <Pressable
            hitSlop={Variables.backButtonHitbox}
            onPress={() => router.back()}
            style={({ pressed }) => ({
              alignSelf: "flex-start",
              opacity: pressed ? 0.5 : 1,
            })}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <SymbolView
                name={{ ios: "chevron.left", android: "chevron_left" }}
                size={12}
                tintColor={Colors.primary}
              />
              <Text style={{ color: Colors.primary }}>Zurück</Text>
            </View>
          </Pressable>
        </View>
        <View style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>
          <View style={{ borderWidth: 4, borderColor: "green" }}>
            <Text
              style={{ color: Colors.text, fontSize: Variables.headerFontSize }}
            >
              {routeProperties.title}
            </Text>
            <View
              style={{ flex: 1, flexDirection: "row", alignItems: "center" }}
            >
              <Text style={{ color: Colors.subText }}>
                {routeProperties.startingPoint}
              </Text>
              <Text style={{ color: Colors.subText }}> - </Text>
              <Text style={{ color: Colors.subText }}>
                {routeProperties.endPoint}
              </Text>
            </View>
          </View>
          <View
            style={{
              borderWidth: 4,
              borderColor: "green",
              flex: 1,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
          <View style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>

            <View style={{ flex: 1 }} />


            <View style={{ marginRight: 8 }}>
              <Pressable hitSlop={Variables.backButtonHitbox}
                                   onPress={() => router.back()}
                                   style={({ pressed }) => ({
                                     alignSelf: "flex-start",
                                     opacity: pressed ? 0.5 : 1,
                                   })}>
                <View style={{ backgroundColor:Colors.primary, padding: 10, alignItems: "center", borderRadius: 9  }}>
                  <Text style={{ color: "white" }}>Bearbeiten</Text>
                </View>
              </Pressable>
            </View>


            <View style={{ marginRight: 8 }}>
              <Pressable hitSlop={Variables.backButtonHitbox}
                                                            onPress={() => router.back()}
                                                            style={({ pressed }) => ({
                                                              alignSelf: "flex-start",
                                                              opacity: pressed ? 0.5 : 1,
                                                            })}>
                <View style={{ backgroundColor:Colors.pureWhite, padding: 10, alignItems: "center", borderRadius: 9, borderColor: Colors.primary, borderWidth: 1}}>
                  <Text style={{ color: "grey" }}>Aktualisieren</Text>
                </View>
              </Pressable>
            </View>
          </View>
          </View>
          </View>
        <View
          style={{
            alignItems: "center",
          }}
        >
          <Text style={{ color: routeProperties.trafficLightColour }}>
            Title: {routeProperties.trafficLightColour}
          </Text>
          <Text>Time to arrive: {routeProperties.timeToArrive}</Text>

          <Text>trafficStatus: {routeProperties.trafficStatus}</Text>
        </View>
      </View>
    </HeaderScrollView>
  );
};




export default YourApp;
