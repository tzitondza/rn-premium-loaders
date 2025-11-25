import React from "react";
import { View } from "react-native";
import { FirecrackerLoader } from "rn-premium-loaders";

export default function BasicUsage() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <FirecrackerLoader size={80} />
    </View>
  );
}
