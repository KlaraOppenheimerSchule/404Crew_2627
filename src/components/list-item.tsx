import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { routeProperties } from "@/types/routeProperties";
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Image, Pressable, Text, View } from "react-native";

function ListItem({ properties }: { properties: routeProperties }) {
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/index_click",
          params: { title: properties.title },
        })
      }
      style={({ pressed }) => ({
        opacity: pressed ? 0.5 : 1,
      })}
    >
      <View
        id="rectangle"
        style={{
          borderRadius: 9,
          borderWidth: 1,
          borderColor:
            properties.trafficLightColour === Colors.statusBad
              ? Colors.alertBorder
              : Colors.border,
          backgroundColor: Colors.pureWhite,
          height: Variables.listItemRectangleSize,
          overflow: "hidden",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        {/*
        <View
          style={{
            width: 15,
            height: 200,
            marginLeft: -10,
            backgroundColor: trafficLightColour,
          }}
        />
        */}
        <View
          style={{
            marginLeft: 10,
            width: 35,
            height: 35,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image
            source={require("@/assets/icons/location/location.png")}
            tintColor={Colors.primary}
            style={{
              width: 24,
              height: 24,
              position: "absolute",
              zIndex: 1,
            }}
          />
          <View
            style={{
              width: 35,
              height: 35,
              borderRadius: 90,
              backgroundColor: Colors.primaryLight,
            }}
          />
        </View>
        <View
          style={{
            flex: 1,
            padding: Variables.listItemBorderPadding,
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{
                color: Colors.text,
                fontSize: Variables.subHeaderFontSize,
              }}
            >
              {properties.title}
            </Text>
            <Text style={{ color: Colors.text, fontSize: Variables.textSize }}>
              {properties.timeToArrive}
            </Text>
          </View>
          <View style={{ paddingVertical: Variables.listItemViewSpacing }} />
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{ color: Colors.subText, fontSize: Variables.textSize }}
            >
              {properties.startingPoint} -- {properties.endPoint}
            </Text>
            <View
              style={{
                borderRadius: 2,
                backgroundColor:
                  properties.trafficLightColour + Variables.transparentModifier,
                paddingVertical: Variables.statusMessageVerticalPadding,
                paddingHorizontal: Variables.statusMessageHorizontalPadding,
                marginVertical: -Variables.statusMessageVerticalPadding,
                marginHorizontal: -Variables.statusMessageHorizontalPadding,
              }}
            >
              <Text style={{ color: properties.trafficLightColour }}>
                {properties.trafficStatus}
              </Text>
            </View>
          </View>
        </View>
        <View
          style={{
            width: 10,
            height: 35,
            borderColor: "red",
            marginRight: 10,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <SymbolView
            name={{ ios: "chevron.right", android: "chevron_right" }}
            size={12}
            tintColor={Colors.subText}
          />
        </View>
      </View>
    </Pressable>
  );
}

export default ListItem;
