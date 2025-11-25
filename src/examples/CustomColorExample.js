import React from "react";
import { View } from "react-native";
import { BreatheCircleLoader } from "rn-premium-loaders";

export default function CustomColorExample() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <BreatheCircleLoader size={100} color="#FF69B4" />
    </View>
  );
}
