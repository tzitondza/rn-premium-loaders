import React, { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { getColor } from "../utils/colors";

export default function DiamondShimmerLoader({
  size = 60,
  color,
  darkMode = false,
  style,
}) {
  const resolvedColor = getColor(color, darkMode, "#FFC7F2");
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 1800,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const spin = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <Animated.View
      style={[
        {
          width: size,
          height: size,
          transform: [{ rotate: spin }, { rotate: "45deg" }],
          backgroundColor: resolvedColor,
        },
        style,
      ]}
    />
  );
}
