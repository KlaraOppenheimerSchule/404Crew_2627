import HeaderScrollView from "@/components/header-scroll-view";
import StatusDetailElement from "@/components/status-details-element";
import { Colors } from "@/constants/colors";
import { Strings } from "@/constants/strings";
import { Variables } from "@/constants/variables";
import { routePropertyTypes } from "@/types/routeProperties";
import { router, useLocalSearchParams } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

const YourApp = () => {
  const { title } = useLocalSearchParams<{ title: string }>();
  const routeProperties = routePropertyTypes.find((r) => r.title === title);
  if (!routeProperties) return <Text>Route not found</Text>;
  return (
    <HeaderScrollView>
      <View
        id="backButton"
        style={{
          marginBottom: Variables.backButtonHitbox,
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
            <Text style={{ color: Colors.primary }}>{Strings.zurück}</Text>
          </View>
        </Pressable>
      </View>
      <View style={{ gap: Variables.viewGapIndexClick }}>
        <View
          id="routeInformation"
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: Variables.viewGapIndexClick,
          }}
        >
          <View>
            <Text
              style={{
                color: Colors.text,
                fontSize: Variables.headerFontSize,
                fontWeight: Variables.subtleBold,
              }}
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
              flex: 1,
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <View
              style={{ flex: 1, flexDirection: "row", alignItems: "center" }}
            >
              <View style={{ flex: 1 }} />

              <View style={{ marginRight: 8 }}>
                <Pressable
                  hitSlop={Variables.backButtonHitbox}
                  onPress={() => router.back()}
                  style={({ pressed }) => ({
                    alignSelf: "flex-start",
                    opacity: pressed ? 0.5 : 1,
                  })}
                >
                  <View
                    style={{
                      height: 35,
                      backgroundColor: Colors.primary,
                      justifyContent: "center",
                      alignItems: "center",
                      borderRadius: 9,
                    }}
                  >
                    <View style={{ marginLeft: 8, marginRight: 8 }}>
                      <Text
                        style={{
                          color: Colors.pureWhite,
                          fontSize: Variables.textSize,
                          fontWeight: Variables.subtleBold,
                        }}
                      >
                        Strecke drehen
                      </Text>
                    </View>
                  </View>
                </Pressable>
              </View>

              <View style={{}}>
                <Pressable
                  hitSlop={Variables.backButtonHitbox}
                  onPress={() => router.back()}
                  style={({ pressed }) => ({
                    alignSelf: "flex-start",
                    opacity: pressed ? 0.5 : 1,
                  })}
                >
                  <View
                    style={{
                      height: 35,
                      width: 35,
                      backgroundColor: Colors.pureWhite,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 9,
                      borderColor: Colors.primary,
                      borderWidth: 1,
                    }}
                  >
                    <View
                      style={{
                        marginLeft: 8,
                        marginRight: 8,
                        gap: 3,
                        flexDirection: "row",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <SymbolView
                        name={{
                          ios: "arrow.trianglehead.2.clockwise.rotate.90",
                          android: "refresh",
                        }}
                        size={18}
                        tintColor={Colors.primary}
                      />
                      {/*
                      <Text
                        style={{
                          fontWeight: Variables.subtleBold,
                          color: Colors.primary,
                          fontSize: Variables.textSize,
                        }}
                      >
                        Aktualisieren
                      </Text>
                      */}
                    </View>
                  </View>
                </Pressable>
              </View>
            </View>
          </View>
        </View>
        <View
          id="trafficStatusArea"
          style={{
            backgroundColor: routeProperties.trafficLightColour,
            minHeight: Variables.statusAreaHeight,
            borderRadius: Variables.statusAreaBorderRadius,
          }}
        >
          <View
            style={{
              margin: Variables.viewMarginsForStatusArea,
              justifyContent: "space-between",
              gap: Variables.viewGapIndexClick,
            }}
          >
            <Text
              style={{
                color: Colors.textOnDark,
                fontSize: Variables.subHeaderFontSize,
              }}
            >
              {Strings.aktuelleVerkehrslage}
            </Text>
            <View
              style={{
                minHeight: Variables.innerViewHeight,
                flex: 1,
                flexDirection: "row",
                gap: Variables.statusAreaGap,
                alignItems: "center",
                margin: 5,
              }}
            >
              <View
                style={{
                  width: 120,
                  height: 120,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    color: "black",
                    fontSize: 50,
                    zIndex: 30,
                    position: "absolute",
                    fontWeight: "bold",
                  }}
                >
                  {routeProperties.avgTrafficSpeed}
                </Text>
                <View
                  style={{
                    top: 17,
                    left: 17,
                    right: 17,
                    bottom: 17,
                    zIndex: 20,
                    borderRadius: 90,
                    backgroundColor: Colors.pureWhite,
                    position: "absolute",
                  }}
                />
                <View
                  style={{
                    top: 4,
                    left: 4,
                    right: 4,
                    bottom: 4,
                    zIndex: 10,
                    borderRadius: 90,
                    backgroundColor: Colors.garmanyTrafficSignRedDarker,
                    position: "absolute",
                  }}
                />
                <View
                  style={{
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    borderRadius: 90,
                    backgroundColor: Colors.pureWhite,
                    position: "absolute",
                  }}
                />
              </View>
              <View
                style={{
                  height: 120,
                  flex: 1,
                }}
              >
                <View style={{ flexDirection: "row" }}>
                  <Text
                    style={{
                      color: Colors.textOnDark,
                      fontSize: Variables.headerFontSize,
                      fontWeight: Variables.statusAreaFontWeight,
                    }}
                  >
                    Achtung
                  </Text>
                  <Text
                    style={{
                      color: Colors.textOnDark,
                      fontSize: Variables.headerFontSize,
                      fontWeight: Variables.statusAreaFontWeight,
                    }}
                  >
                    {" "}
                    -{" "}
                  </Text>
                  <Text
                    style={{
                      color: Colors.textOnDark,
                      fontSize: Variables.headerFontSize,
                      fontWeight: Variables.statusAreaFontWeight,
                    }}
                  >
                    {routeProperties.trafficStatus}
                  </Text>
                </View>
                <View>
                  <Text
                    style={{
                      marginTop: Variables.marginForStatusText,
                      color: Colors.textOnDark,
                      fontSize: Variables.subHeaderFontSize,
                    }}
                  >
                    {routeProperties.statusMessage}
                  </Text>
                  <View style={{ marginTop: 50 }}>
                    <Text>Verbesserungsbedürftig</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
        <View
          id="trafficStatusDetails"
          style={{
            flex: 1,
            flexDirection: "row",
            height: Variables.trafficStatusDetailsHeight,
            gap: Variables.statusDetailGaps,
          }}
        >
          <StatusDetailElement
            elementType="Fahrtzeit"
            status={routeProperties.timeToArrive}
          />
          <StatusDetailElement
            elementType="Verzögerung"
            status={routeProperties.trafficLatency}
          />
          <StatusDetailElement
            elementType="Ø Tempo"
            status={routeProperties.avgTrafficSpeed + " km/h"}
          />
        </View>
        <View id="trafficInformation" style={{ gap: 10 }}>
          <View>
            <Text
              style={{
                fontSize: Variables.headerFontSize,
                color: Colors.text,
                fontWeight: Variables.subtleBold,
              }}
            >
              Aktueller Status
            </Text>
          </View>
          <View
            style={{
              backgroundColor: Colors.dangerBackground,
              borderRadius: 10,
            }}
          >
            <View style={{ margin: Variables.viewMargins, gap: 10 }}>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <View
                  style={{
                    backgroundColor: routeProperties.trafficLightColour,
                    borderRadius: 90,
                    width: 7,
                    height: 7,
                  }}
                />
                <View>
                  <Text
                    style={{
                      color: routeProperties.trafficLightColour,
                      fontSize: Variables.subHeaderFontSize,
                      fontWeight: Variables.subtleBold
                    }}
                  >
                    {"  "}
                    {routeProperties.trafficInformation}
                  </Text>
                </View>
              </View>
              <View>
                <Text style={{ color:routeProperties.trafficLightColour, fontSize: Variables.textSize }}>
                  {routeProperties.detailedTrafficInformation}
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View id="routeButtons">
          <View style={{ gap: 10 }}>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => ({
                opacity: pressed ? 0.5 : 1,
              })}
            >
              <View
                style={{
                  flex: 1,
                  height: Variables.primaryButtonHeight,
                  borderRadius: 9,
                  backgroundColor: Colors.primary,
                }}
              >
                <View
                  style={{
                    flex: 1,
                    margin: Variables.marginForStatusDetailsElement,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text
                    style={{
                      color: Colors.pureWhite,
                      fontSize: Variables.textSize,
                    }}
                  >
                    Strecke bearbeiten
                  </Text>
                </View>
              </View>
            </Pressable>
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => ({
                opacity: pressed ? 0.5 : 1,
              })}
            >
              <View
                style={{
                  flex: 1,
                  height: Variables.primaryButtonHeight,
                  borderRadius: 9,
                  borderWidth: 1,
                  borderColor: Colors.border,
                  backgroundColor: Colors.pureWhite,
                }}
              >
                <View
                  style={{
                    flex: 1,
                    margin: Variables.marginForStatusDetailsElement,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text
                    style={{
                      color: Colors.text,
                      fontSize: Variables.textSize,
                    }}
                  >
                    Benachrichtigungen
                  </Text>
                </View>
              </View>
            </Pressable>
          </View>
        </View>
        <View style={{ marginTop: "auto" }}>
          <Text style={{ color: Colors.subText, fontSize: Variables.textSize }}>
            Letze Aktualisierung: {routeProperties.lastUpdate}
          </Text>
        </View>
      </View>
    </HeaderScrollView>
  );
};

export default YourApp;
