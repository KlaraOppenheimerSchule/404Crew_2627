import HeaderScrollView from "@/components/header-scroll-view";
import StatusDetailElement from "@/components/status-details-element";
import { Colors } from "@/constants/colors";
import { Strings } from "@/constants/strings";
import { Variables } from "@/constants/variables";
import { routePropertyTypes } from "@/types/routeProperties";
import { modifyColor } from "@/utils/colorUtility";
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
              gap: 10,
            }}
          >
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                gap: 10,
                alignItems: "center",
              }}
            >
              <View
                style={{
                  width: 30,
                  height: 25,
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "-3px 3px 8px rgba(0, 0, 0, 0.2)",
                }}
              >
                <SymbolView
                  name={{ ios: "car.2.fill", android: "chevron_left" }}
                  size={20}
                  tintColor={Colors.pureWhite}
                  style={{ position: "absolute" }}
                />
                <View
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    left: 0,
                    bottom: 0,
                    borderRadius: 3,

                    backgroundColor:
                      routeProperties.trafficLightColour ===
                      Colors.statusWarning
                        ? modifyColor(
                            routeProperties.trafficLightColour,
                            1.3,
                            60,
                            70,
                          )
                        : modifyColor(
                            routeProperties.trafficLightColour,
                            1,
                            40,
                            55,
                          ),
                    zIndex: -10,
                  }}
                />
              </View>
              <View>
                <Text
                  style={{
                    fontWeight: Variables.subtleBold,
                    color: Colors.pureWhite,
                    fontSize: Variables.subHeaderFontSize,
                  }}
                >
                  {Strings.aktuelleVerkehrslage}
                </Text>
              </View>
            </View>
            <View
              style={{
                margin: Variables.viewMarginsForStatusArea - 7,
                flex: 1,
                flexDirection: "row",
                gap: 10,
                justifyContent: "space-between",
              }}
            >
              <View
                style={{
                  height: 100,
                  width: 100,
                }}
              >
                <View
                  style={{
                    flex: 1,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <View
                    style={{
                      position: "absolute",
                      top: 0,
                      right: 0,
                      left: 0,
                      bottom: 0,
                      borderRadius: 10,
                      backgroundColor:
                        routeProperties.trafficLightColour ===
                        Colors.statusWarning
                          ? modifyColor(
                              routeProperties.trafficLightColour,
                              1.3,
                              40,
                              80,
                            )
                          : modifyColor(
                              routeProperties.trafficLightColour,
                              1,
                              30,
                              80,
                            ),
                      boxShadow: "-3px 3px 8px rgba(0, 0, 0, 0.2)",
                    }}
                  >
                    <View
                      style={{
                        margin: 10,

                        flex: 1,
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <View>
                        <Text style={{ color: Colors.pureBlack }}>Ø Tempo</Text>
                      </View>
                      <View style={{ alignItems: "center" }}>
                        <View>
                          <Text
                            style={{
                              color: routeProperties.trafficLightColour,
                              fontSize: 40,
                              fontWeight: 800,
                              marginTop: -5,
                              marginBottom: -7.5,
                            }}
                          >
                            {routeProperties.avgTrafficSpeed}
                          </Text>
                        </View>
                        <View>
                          <Text
                            style={{
                              color: routeProperties.trafficLightColour,
                              fontSize: 20,
                              fontWeight: Variables.subtleBold,
                            }}
                          >
                            km/h
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
              <View
                style={{
                  backgroundColor:
                    routeProperties.trafficLightColour === Colors.statusWarning
                      ? modifyColor(
                          routeProperties.trafficLightColour,
                          1.3,
                          40,
                          80,
                        )
                      : modifyColor(
                          routeProperties.trafficLightColour,
                          1,
                          30,
                          80,
                        ),
                  width: 2,
                  top: 0,
                  bottom: 0,
                  marginTop: 10,
                  marginBottom: 10,
                }}
              />
              <View
                style={{
                  right: 0,
                  flex: 1,
                  marginTop: 10,
                  marginBottom: 10,
                }}
              >
                <View style={{ flexDirection: "row" }}>
                  <Text
                    style={{
                      fontSize: Variables.titleSize,
                      color: Colors.pureWhite,
                      fontWeight: Variables.Bold,
                    }}
                  >
                    {routeProperties.trafficStatus}
                  </Text>
                </View>
                <View>
                  <Text
                    style={{
                      fontSize: Variables.subHeaderFontSize,
                      color: Colors.pureWhite,
                    }}
                  >
                    {routeProperties.statusMessage}
                  </Text>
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
              backgroundColor: modifyColor(
                routeProperties.trafficLightColour,
                1,
                32.5,
                92,
              ),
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
                      fontWeight: Variables.subtleBold,
                    }}
                  >
                    {"  "}
                    {routeProperties.trafficInformation}
                  </Text>
                </View>
              </View>
              <View>
                <Text
                  style={{
                    color: routeProperties.trafficLightColour,
                    fontSize: Variables.textSize,
                  }}
                >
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
