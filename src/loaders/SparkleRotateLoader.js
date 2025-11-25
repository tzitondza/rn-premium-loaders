import React, { useEffect, useRef } from "react";
import { Animated } from "react-native";
import { getColor } from "../utils/colors";

export default function SparkleRotateLoader({
  size = 90,
  color,
  darkMode = false,
  style,
}) {
  const resolvedColor = getColor(color, darkMode, "#FF9AF2");
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 1500,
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
          borderRadius: size,
          backgroundColor: resolvedColor,
          transform: [{ rotate: spin }],
          shadowColor: resolvedColor,
          shadowOpacity: 0.8,
          shadowRadius: 20,
          elevation: 10, // for Android shadow
        },
        style,
      ]}
    />
  );
}
