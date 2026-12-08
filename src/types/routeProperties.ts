import { Colors } from "@/constants/colors";

export type routeProperties = {
  title: string;
  trafficLightColour: string;
  timeToArrive: string;
  startingPoint: string;
  endPoint: string;
  trafficStatus: string;
  trafficLatency: string;
  avgTrafficSpeed: string;
  statusMessage: string;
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
  },
];
