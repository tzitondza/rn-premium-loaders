import React, { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { getColor } from "../utils/colors";

export default function WaveDotsLoader({
  size = 12,
  color,
  darkMode = false,
  style,
}) {
  const resolvedColor = getColor(color, darkMode, "#FFC2E8");
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  const animateDot = (dot, delay) =>
    Animated.loop(
      Animated.sequence([
        Animated.timing(dot, {
          toValue: -size * 0.8,
          duration: 400,
          useNativeDriver: true,
          delay,
        }),
        Animated.timing(dot, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    ).start();

  useEffect(() => {
    animateDot(dot1, 0);
    animateDot(dot2, 200);
    animateDot(dot3, 400);
  }, []);

  return (
    <View
      style={[
        { flexDirection: "row", alignItems: "center", gap: 10 },
        style,
      ]}
    >
      {[dot1, dot2, dot3].map((a, i) => (
        <Animated.View
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: size,
            backgroundColor: resolvedColor,
            transform: [{ translateY: a }],
          }}
        />
      ))}
    </View>
  );
}
