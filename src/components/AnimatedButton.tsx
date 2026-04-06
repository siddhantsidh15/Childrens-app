import React, { ReactNode, useRef } from "react";
import {
  Text,
  TouchableWithoutFeedback,
  Animated,
  StyleSheet,
  View,
  ImageBackground,
} from "react-native";

type ThemeKey = "LEVELS" | "SCOREBOARD" | "PROFILE" | "BACK";

const THEME_COLORS = {
  LEVELS: "#5DB6E8", // Blue
  SCOREBOARD: "#9ADE62", // Green
  PROFILE: "#F786AA", // Pink
  Default: "#A29BFE", // Soft Purple (Fallback)
  BACK: "#A29BFE", // Soft Purple (Fallback)
};

const AnimatedButton = ({
  title,
  useFor,
  onPress,
  children,
}: {
  title: string;
  useFor?: ThemeKey;
  onPress: () => void;
  children?: ReactNode;
  color? : string
}) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  // 2. Determine color based on prop
  const mainColor = THEME_COLORS[useFor as ThemeKey] || THEME_COLORS.Default;
  const shadowColor = darkenColor(mainColor);

  const onPressIn = () => {
    Animated.spring(animatedValue, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4, // Makes it extra "bouncy" for kids
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(animatedValue, {
      toValue: 0,
      useNativeDriver: true,
      friction: 8,
    }).start();
  };

  const animatedStyle = {
    transform: [
      {
        scale: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0.9], // Shrinks slightly more for emphasis
        }),
      },
      {
        rotate: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: ["0deg", "-2deg"], // Tilts the button slightly left
        }),
      },
    ],
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
    >
      <Animated.View style={[styles.container, animatedStyle]}>
        <View style={[styles.shadow, { backgroundColor: shadowColor }]} />
        <View style={[styles.button, { backgroundColor: mainColor }]}>
          <View style={styles.innerHighlight}>
            {children && <View style={styles.iconContainer}>{children}</View>}
            <Text style={styles.text}>{title}</Text>
          </View>
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
};

// Helper function to create the 3D depth effect
const darkenColor = (hex: string) => {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);

  r = Math.floor(r * 0.8);
  g = Math.floor(g * 0.8);
  b = Math.floor(b * 0.8);

  return `rgb(${r}, ${g}, ${b})`;
};

const styles = StyleSheet.create({
  container: {
    width: "85%",
    height: 90,
    marginVertical: 12,
    alignSelf: "center",
  },
  button: {
    flex: 1,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#2D3436", // The dark "Outline"
    padding: 4,
  },
  shadow: {
    position: "absolute",
    top: 6,
    left: 0,
    right: 0,
    bottom: -6,
    borderRadius: 25,
  },
  text: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  innerHighlight: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.2)", // Soft inner glow
    justifyContent: "center",
    paddingHorizontal: 15,
    width: "100%",
    alignItems: "center",
  },
  iconContainer: { marginRight: 15 }, // Space between dino and text
});

export default AnimatedButton;
