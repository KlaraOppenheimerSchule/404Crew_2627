import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { Image, Text, View } from "react-native";

type ListItemProps = {
  title: string;
  trafficLightColour: string;
  avgSpeed?: string;
};

function ListItem({ title, trafficLightColour }: ListItemProps) {
  return (
    <View>
      <View
        id="rectangle"
        style={{
          borderRadius: 9,
          borderWidth: 1.5,
          borderColor:
            trafficLightColour === Colors.statusBad
              ? Colors.alertBorder
              : Colors.border,
          backgroundColor: Colors.pureWhite,
          height:
            trafficLightColour === Colors.statusBad
              ? Variables.listItemRectangleSize + 20
              : Variables.listItemRectangleSize,
          overflow: "hidden",
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 15,
            height: 200,
            marginLeft: -10,
            backgroundColor: trafficLightColour,
          }}
        />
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
            <Text>{title}</Text>
            <Text>time to arrive</Text>
          </View>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text>Weg -- Ziel</Text>
            <View
              style={{
                borderRadius: 2,
                backgroundColor:
                  trafficLightColour + Variables.transparentModifier,
                paddingVertical: Variables.statusMessageVerticalPadding,
                paddingHorizontal: Variables.statusMessageHorizontalPadding,
                marginVertical: -Variables.statusMessageVerticalPadding,
                marginHorizontal: -Variables.statusMessageHorizontalPadding,
              }}
            >
              <Text style={{ color: trafficLightColour }}>Verkehrsstatus</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

export default ListItem;
