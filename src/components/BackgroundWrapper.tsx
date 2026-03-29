import React, { ReactNode } from "react";
import { ImageBackground, StyleSheet, ViewStyle } from "react-native";

type Props = {
  children: ReactNode;
  backgroundImage?: any;
  style?: ViewStyle;
};

const BackgroundWrapper = ({ children, backgroundImage, style }: Props) => {
  if (backgroundImage) {
    return (
      <ImageBackground
        source={backgroundImage}
        style={[styles.container, style]}
        resizeMode="cover"
      >
        {children}
      </ImageBackground>
    );
  }

  return <>{children}</>; // fallback (no bg)
};

export default BackgroundWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});