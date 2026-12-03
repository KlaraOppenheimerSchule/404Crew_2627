import HeaderScrollView from "@/components/header-scroll-view";
import ListItem from "@/components/list-item";
import RouteList from "@/components/route-list";
import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { Text, View } from "react-native";

const YourApp = () => {
  return (
    <HeaderScrollView
      style={{
        marginLeft: Variables.viewMargins,
        marginRight: Variables.viewMargins,
      }}
    >
      <View
        style={
          {
            /*
          borderWidth: 1,
          borderColor: "red",
          */
          }
        }
      >
        <Text
          style={{ fontSize: Variables.headerFontSize, color: Colors.text }}
        >
          Meine Strecken
        </Text>
        <View style={{ paddingTop: Variables.subtitleSpacing }} />
        <RouteList>
          <ListItem title="Schule" trafficLightColour={Colors.statusBad} />
          <ListItem
            title="teslistitem2"
            trafficLightColour={Colors.statusWarning}
          />
          <ListItem
            title="teslistitem3"
            trafficLightColour={Colors.statusGood}
          />
        </RouteList>
      </View>
    </HeaderScrollView>
  );
};

export default YourApp;
