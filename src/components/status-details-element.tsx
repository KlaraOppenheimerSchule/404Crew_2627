import { Colors } from "@/constants/colors";
import { Variables } from "@/constants/variables";
import { Text, View, ViewProps } from "react-native";

type StatusDetailElementProps = ViewProps & {
  elementType: string;
  status: string;
};

function StatusDetailElement({
  elementType,
  status,
  ...rest
}: StatusDetailElementProps) {
  return (
    <View
      style={{
        ...rest,
        flex: 1,
        borderRadius: 9,
        borderWidth: 1,
        borderColor: Colors.border,
        backgroundColor: Colors.pureWhite,
        overflow: "hidden",
        flexDirection: "row",
      }}
    >
      <View
        style={{
          margin: Variables.marginForStatusDetailsElement,
          marginTop: 14,
          marginBottom: 14,
          justifyContent: "space-between",
        }}
      >
        <Text style={{ color: Colors.subText }}>{elementType}</Text>
        <Text>{status}</Text>
      </View>
    </View>
  );
}

export default StatusDetailElement;
