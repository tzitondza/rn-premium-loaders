import React, { useEffect, useRef } from "react";
import { Animated, View } from "react-native";
import { getColor } from "../utils/colors";

export default function AuroraFadeLoader({
  size = 80,
  color,
  darkMode = false,
  style
}) {
  const resolvedColor = getColor(color, darkMode, "#B0E4FF");

  const opacity = useRef(new Animated.Value(0.4)).current;
  const translate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Aurora pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1600,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.35,
          duration: 1600,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Aurora drift
    Animated.loop(
      Animated.sequence([
        Animated.timing(translate, {
          toValue: 20,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(translate, {
          toValue: -20,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: 20,
          overflow: "hidden",
        },
        style,
      ]}
    >
      {/* Main aurora layer */}
      <Animated.View
        style={{
          flex: 1,
          opacity,
          transform: [{ translateX: translate }],
          backgroundColor: resolvedColor,
        }}
      />

      {/* Second aurora ribbon */}
      <Animated.View
        style={{
          position: "absolute",
          width: size * 1.6,
          height: size * 1.6,
          borderRadius: size,
          backgroundColor: darkMode
            ? "rgba(120, 120, 255, 0.25)"
            : "rgba(255, 166, 253, 0.35)",
          transform: [
            {
              translateX: translate.interpolate({
                inputRange: [-20, 20],
                outputRange: [20, -20],
              }),
            },
          ],
        }}
      />
    </View>
  );
}
