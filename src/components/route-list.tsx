import {Variables} from "@/constants/variables";
import { ReactNode } from "react";
import {View} from "react-native";

function RouteList({children}: {children: ReactNode}){
    return (
        <View style={{ gap: Variables.defaultListSpacing }}>
            {children}
        </View>
    );
}

export default RouteList;

