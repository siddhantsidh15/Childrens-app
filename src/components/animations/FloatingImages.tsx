import React, { useEffect, useRef } from "react";
import { Animated, View, StyleSheet, ImageSourcePropType } from "react-native";

interface GrowingImageProps {
  source: ImageSourcePropType;
}

const GrowingImage = ({ source }: GrowingImageProps) => {
  // We start at 1.0 (original size)
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Continuous pulsing scale animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2, // Grow to 120%
          duration: 1000,
          useNativeDriver: true, // Scale is supported by native driver
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.8, // Shrink to 80%
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [scaleAnim]);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={source}
        style={[
          styles.image,
          {
            transform: [{ scale: scaleAnim }], // Apply the animation here
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: "contain",
  },
});

export default GrowingImage;
