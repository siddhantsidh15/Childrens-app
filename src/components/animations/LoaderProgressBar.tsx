import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import Svg, { Rect} from 'react-native-svg';
import Animated, { 
  useAnimatedProps, 
  useSharedValue, 
  withTiming, 
  withRepeat, 
  withSequence, 
  useAnimatedStyle 
} from 'react-native-reanimated';

const AnimatedRect = Animated.createAnimatedComponent(Rect);

interface LoadingProps {
  style?: ViewStyle;
}

const LoaderProgressBar: React.FC<LoadingProps> = ({ style }) => {
  const [progress, setProgress] = useState(25)
  const animatedProgress = useSharedValue(0);
  const textOpacity = useSharedValue(1);

const increaseProgress = () => {
  // 1. Check if we've already reached the target
  if (progress >= 90) return;

  // 2. Schedule the next jump
  setTimeout(() => {
    setProgress((prevProgress) => {
      const increment = Math.floor(Math.random() * 10) + 1; // Jump by 1-10
      const nextValue = prevProgress + increment;
      
      // 3. Cap it at 90 so it doesn't overshot before the app is actually "ready"
      return nextValue > 90 ? 85 + Math.random() * 10: nextValue;
    });
  }, Math.random() * 50 + 20);
};

// To make it start automatically, you'd use this:
useEffect(() => {
  if (progress < 90) {
    increaseProgress();
  }
}, [progress]);

  // Animate the progress bar width
  useEffect(() => {
    animatedProgress.value = withTiming(progress, { duration: 500 });
  }, [progress]);

  // Create the blinking effect for the text
  useEffect(() => {
    textOpacity.value = withRepeat(
      withSequence(
        withTiming(0.3, { duration: 500 }),
        withTiming(1, { duration: 500 })
      ),
      -1, // Loop infinitely
      true // Reverse the animation
    );
  }, []);

  const animatedProps = useAnimatedProps(() => {
    // Mapping 0-100 progress to the SVG width (e.g., 280)
    const width = (animatedProgress.value / 100) * 280;
    return {
      width: Math.max(width, 20), // Minimum width for the rounded corners
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
  }));

  return (
    <View style={[styles.container, style]}>
      {/* Blinking Loading Text */}
      <Animated.View style={animatedTextStyle}>
        <Text style={styles.loadingText}>LOADING...</Text>
      </Animated.View>

      {/* Cartoonish Progress Bar using SVG */}
      <View style={styles.barContainer}>
        <Svg height="40" width="300" viewBox="0 0 300 40">
          {/* Background Track (Chunky Border Style) */}
          <Rect
            x="5"
            y="5"
            width="290"
            height="30"
            rx="15"
            fill="#2D3436" // Dark outline/track
          />
          <Rect
            x="10"
            y="10"
            width="280"
            height="20"
            rx="10"
            fill="#FFFFFF" // Inner white track
            opacity={0.3}
          />
          
          {/* Animated Progress Fill */}
          <AnimatedRect
            x="10"
            y="10"
            height="20"
            rx="10"
            fill="#00CEC9" // Bright Teal/Cartoonish color
            animatedProps={animatedProps}
          />
          
          {/* Glossy highlight for that 3D cartoon look */}
          <Rect
            x="15"
            y="13"
            width="100"
            height="4"
            rx="2"
            fill="#FFFFFF"
            opacity={0.5}
          />
        </Svg>
      </View>

      <Text style={styles.percentageText}>{Math.round(progress)}%</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 28,
    fontWeight: '900',
    color: '#cbf7ffff', // Bright coral
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 3,
    letterSpacing: 2,
  },
  barContainer: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  percentageText: {
    position: "absolute",
    zIndex: 999,
    top: 75,
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default LoaderProgressBar;