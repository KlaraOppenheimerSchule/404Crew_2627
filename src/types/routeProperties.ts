import { Colors } from "@/constants/colors";

export type routeProperties = {
  title: string;
  trafficLightColour: string;
  timeToArrive: string;
  startingPoint: string;
  endPoint: string;
  trafficStatus: string;
  statusMessage: string;
  trafficLatency: string;
  avgTrafficSpeed: string;
  trafficInformation: string;
  detailedTrafficInformation: string;
  lastUpdate?: string;
  isRouteTurned: boolean;
  status: "bad" | "warning" | "good";
};

//Just for Testing because no backend exist
export const routePropertyTypes: routeProperties[] = [
  {
    title: "Arbeit",
    trafficLightColour: Colors.statusBad,
    timeToArrive: "50 min",
    startingPoint: "Kitzingen",
    endPoint: "Würzburg",
    trafficStatus: "Verkehr",
    trafficLatency: "+15 min",
    avgTrafficSpeed: "10",
    statusMessage: "Langsamer als Üblich",
    trafficInformation: "Stau auf der B8 Richtung Würzburg",
    detailedTrafficInformation:
      "Unfall zwischen Kitzingen und Biebelried, rechter Fahrstreifen gesperrt.",
    lastUpdate: "vor 2 min",
    isRouteTurned: false,
    status: "bad",
  },
  {
    title: "Schule",
    trafficLightColour: Colors.statusWarning,
    timeToArrive: "30 min",
    startingPoint: "Start",
    endPoint: "Ende",
    trafficStatus: "Stockend",
    trafficLatency: "+5 min",
    avgTrafficSpeed: "40",
    statusMessage: "Etwas langsamer als üblich",
    trafficInformation: "Stockender Verkehr am Ortseingang",
    detailedTrafficInformation:
      "Erhöhtes Verkehrsaufkommen durch Berufsverkehr.",
    lastUpdate: "vor 5 min",
    isRouteTurned: false,
    status: "warning",
  },
  {
    title: "Training",
    trafficLightColour: Colors.statusGood,
    timeToArrive: "10 min",
    startingPoint: "Start",
    endPoint: "Ende",
    trafficStatus: "Frei",
    trafficLatency: "0 min",
    avgTrafficSpeed: "50",
    statusMessage: "Üblicher Verkehr",
    trafficInformation: "Keine Störungen",
    detailedTrafficInformation:
      "Auf der gesamten Strecke fließt der Verkehr normal.",
    lastUpdate: "vor 1 min",
    isRouteTurned: false,
    status: "good",
  },
];

// symbol car.2 for traffic
// symbol xmark.octagon for hold
// symbol hand.thumbsup.fill for free
