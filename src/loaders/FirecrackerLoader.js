import React, { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { getColor } from "../utils/colors";

export default function FirecrackerLoader({
  size = 70,
  color,
  darkMode = false,
  style,
}) {
  const scale1 = useRef(new Animated.Value(0)).current;
  const scale2 = useRef(new Animated.Value(0)).current;
  const scale3 = useRef(new Animated.Value(0)).current;

  const runPulse = (anim, delay) => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  useEffect(() => {
    runPulse(scale1, 0);
    runPulse(scale2, 300);
    runPulse(scale3, 600);
  }, []);

  const baseColor = getColor(color, darkMode, "#FF6FD8");

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      {/* Outer Glow */}
      <Animated.View
        style={{
          position: "absolute",
          width: size * 1.6,
          height: size * 1.6,
          borderRadius: size * 1.6,
          backgroundColor: baseColor,
          opacity: 0.12,
          transform: [{ scale: scale1 }],
        }}
      />

      {/* Mid Blast */}
      <Animated.View
        style={{
          position: "absolute",
          width: size * 1.2,
          height: size * 1.2,
          borderRadius: size * 1.2,
          backgroundColor: baseColor,
          opacity: 0.2,
          transform: [{ scale: scale2 }],
        }}
      />

      {/* Core Firecracker Pop */}
      <Animated.View
        style={{
          width: size * 0.75,
          height: size * 0.75,
          borderRadius: size,
          backgroundColor: baseColor,
          opacity: 0.4,
          transform: [{ scale: scale3 }],
        }}
      />
    </View>
  );
}
