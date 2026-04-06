import React, { useEffect, useMemo } from "react";

import { Dimensions, StyleSheet } from "react-native";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withDelay,
  Easing,
} from "react-native-reanimated";

interface FloatingEmitterProps {
  Element: React.ElementType;
  count?: number;
  baseColor?: string;
  isRandomColor?: boolean;
  loop?: boolean;
  speedRange: [number, number];
  delay: number;
  fromTop?: boolean; // 🔥 NEW PROP: true = top to bottom, false = bottom to top
}

const { height, width } = Dimensions.get("window");

const COLORS = ["#EF4444", "#3B82F6", "#10B981", "#F59E0B", "#8B5CF6"];

const FloatingItem = ({
  Element,
  delay,
  baseColor,
  isRandomColor,
  speedRange = [8000, 12000],
  fromTop = false, // Defaulting to original behavior
}: FloatingEmitterProps) => {
  const randomScale = useMemo(() => 0.4 + Math.random() * 0.6, []);
  const randomDuration = useMemo(
    () => speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]),
    [speedRange]
  );
  const randomLeft = useMemo(() => Math.random() * (width - 60), []);
  const itemColor = useMemo(
    () =>
      isRandomColor
        ? COLORS[Math.floor(Math.random() * COLORS.length)]
        : baseColor,
    [isRandomColor, baseColor]
  );

  // 🔥 Dynamically set start and end positions
  // Top-to-Bottom: Start at -200, go to height + 200
  // Bottom-to-Top: Start at height + 200, go to -200
  const START_Y = fromTop ? -200 : height + 200;
  const END_Y = fromTop ? height + 200 : -200;

  const translateY = useSharedValue(START_Y);
  const driftX = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withTiming(END_Y, {
          duration: randomDuration,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );

    driftX.value = withRepeat(
      withTiming(20, {
        duration: 2000,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true
    );
  }, [delay, randomDuration, END_Y]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      position: "absolute",
      left: randomLeft,
      transform: [
        { translateY: translateY.value },
        { translateX: driftX.value },
        { scale: randomScale },
      ],
    };
  });

  return (
    <Animated.View style={animatedStyle}>
      <Element color={itemColor} />
    </Animated.View>
  );
};

export const FloatingEmitterSvg = ({
  Element,
  count = 5,
  baseColor = "#EF4444",
  isRandomColor = true,
  speedRange = [8000, 12000],
  fromTop = false, // 🔥 Pass it through here
}: any) => {
  return (
    <Animated.View style={StyleSheet.absoluteFill} pointerEvents="none">
      {[...Array(count)].map((_, i) => (
        <FloatingItem
          key={i}
          Element={Element}
          delay={i * (speedRange[0] / count)}
          baseColor={baseColor}
          isRandomColor={isRandomColor}
          speedRange={speedRange}
          fromTop={fromTop}
        />
      ))}
    </Animated.View>
  );
};
