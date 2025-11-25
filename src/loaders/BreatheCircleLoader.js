import React, { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { getColor } from "../utils/colors";

export default function BreatheCircleLoader({
  size = 80,
  color,
  darkMode = false,
  style,
}) {
  const resolvedColor = getColor(color, darkMode, "#FFE4FA");
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.15,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.8,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size,
          backgroundColor: resolvedColor,
          transform: [{ scale }],
        },
        style,
      ]}
    />
  );
}
