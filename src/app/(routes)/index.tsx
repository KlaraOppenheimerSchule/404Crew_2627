import HeaderScrollView from "@/components/header-scroll-view";
import ListItem from "@/components/list-item";
import RouteList from "@/components/route-list";
import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { routePropertyTypes } from "@/types/routeProperties";
import { Text, View } from "react-native";

const YourApp = () => {
  return (
    <HeaderScrollView
      style={{
        marginLeft: Variables.viewMargins,
        marginRight: Variables.viewMargins,
      }}
    >
      <View>
        <Text
          style={{ fontSize: Variables.headerFontSize, color: Colors.text }}
        >
          Meine Strecken
        </Text>
        <View style={{ paddingTop: Variables.subtitleSpacing }} />
        <RouteList>
          <ListItem properties={routePropertyTypes[0]} />
          <ListItem properties={routePropertyTypes[1]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
          <ListItem properties={routePropertyTypes[2]} />
        </RouteList>
      </View>
    </HeaderScrollView>
  );
};

export default YourApp;
