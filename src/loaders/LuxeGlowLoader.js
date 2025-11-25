import React, { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { getColor } from "../utils/colors";

export default function LuxeGlowLoader({
  size = 60,
  color,
  darkMode = false,
  style,
}) {
  const resolvedColor = getColor(color, darkMode, "#FFD4F5");
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 900,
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
          borderRadius: size * 0.6,
          backgroundColor: resolvedColor,
          opacity,
        },
        style,
      ]}
    />
  );
}
