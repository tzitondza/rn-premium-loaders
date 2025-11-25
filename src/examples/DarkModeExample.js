import React from "react";
import { View } from "react-native";
import { NeonFlickerLoader } from "rn-premium-loaders";

export default function DarkModeExample() {
  return (
    <View style={{ backgroundColor: "#000", flex: 1, justifyContent: "center", alignItems: "center" }}>
      <NeonFlickerLoader size={80} darkMode />
      <FirecrackerLoader size={80} darkMode />
      <BreatheCircleLoader size={80} darkMode />
    </View>
  );
}
