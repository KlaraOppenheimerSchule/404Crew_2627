import { Colors } from "@/constants/colors";

export type routeProperties = {
  title: string;
  trafficLightColour: string;
  timeToArrive: string;
  startingPoint: string;
  endPoint: string;
  trafficStatus: string;
  avgSpeed?: string;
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
  },
  {
    title: "Schule",
    trafficLightColour: Colors.statusWarning,
    timeToArrive: "30 min",
    startingPoint: "Start",
    endPoint: "Ende",
    trafficStatus: "Stockend",
  },
  {
    title: "Training",
    trafficLightColour: Colors.statusGood,
    timeToArrive: "10 min",
    startingPoint: "Start",
    endPoint: "Ende",
    trafficStatus: "Frei",
  },
];
