import React, { useEffect, useRef } from "react";
import {
  Animated,
  Image,
  View,
  StyleSheet,
  ImageSourcePropType,
} from "react-native";

interface GlowingImageProps {
  source: ImageSourcePropType;
  glowColor?: string;
}
const GlowingImage = ({
  source,
  glowColor = "#292b12ff",
}: GlowingImageProps) => {
  const glowAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Continuous pulsing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1.2,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.8,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* THE GLOW LAYER */}
      <Animated.Image
        source={source}
        blurRadius={10}
        style={[
          styles.imageBase,
          {
            transform: [{ scale: 1.9 }], // Slightly larger than original
            opacity: glowAnim, // Pulses opacity
            tintColor: glowColor,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  imageBase: {
    width: 100,
    height: 100,
    position: "absolute",
  },
});

export default GlowingImage;
