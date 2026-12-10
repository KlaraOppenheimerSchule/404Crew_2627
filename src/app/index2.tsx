import HeaderScrollView from "@/components/header-scroll-view";
import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { useState } from "react";
import { Switch, Text, View } from "react-native";

const YourApp = () => {
  const [an, setAn] = useState(false);
  const [nurGrosseVerspaetung, setNurGrosseVerspaetung] = useState(false);
  const [Darkmode, setDarkmode] = useState(false);

  return (
    <HeaderScrollView>
      <View style={{ gap: 10 }}>
        <Text style={styles.Überschrift}>Benachrichtigungen:</Text>

        <View
          style={{
            borderRadius: 9,
            borderWidth: 1,
            borderColor: Colors.border,
            backgroundColor: Colors.pureWhite,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              margin: 7,
              alignItems: "center",
            }}
          >
            <Text style={styles.subtext}>Stau Warnung</Text>
            <Switch value={an} onValueChange={setAn}></Switch>
          </View>
        </View>

        <View
          style={{
            borderRadius: 9,
            borderWidth: 1,
            borderColor: Colors.border,
            backgroundColor: Colors.pureWhite,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              margin: 7,
              alignItems: "center",
            }}
          >
            <Text style={styles.subtext}>Nur Große Verspätung</Text>
            <Switch
              value={nurGrosseVerspaetung}
              onValueChange={setNurGrosseVerspaetung}
            ></Switch>
          </View>
        </View>

        <Text style={styles.Überschrift}>Darkmode:</Text>

        <View
          style={{
            borderRadius: 9,
            borderWidth: 1,
            borderColor: Colors.border,
            backgroundColor: Colors.pureWhite,
            justifyContent: "center",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              margin: 7,
              alignItems: "center",
            }}
          >
            <Text style={styles.subtext}>Darkmode</Text>
            <Switch value={Darkmode} onValueChange={setDarkmode}></Switch>
          </View>
        </View>

        <View style={{ alignItems: "center" }}>
          <View>
            <Text style={styles.appinfo}>APP: Stau Tracker</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Text style={styles.appinfo}>Version: 1.0.0.0</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Text style={styles.appinfo}>Entwicklet von: 404 Crew</Text>
          </View>
        </View>
      </View>
    </HeaderScrollView>
  );
};

const styles = {
  appinfo: {
    fontSize: 12,
    color: Colors.subText,
  },

  Überschrift: {
    fontSize: Variables.headerFontSize,
    color: Colors.text,
  },
  subtext: {
    fontSize: Variables.subHeaderFontSize,
    color: Colors.text,
  },
};

export default YourApp;
