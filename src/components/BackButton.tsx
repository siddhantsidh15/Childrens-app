import React from "react";
import { Image, StyleSheet, TouchableOpacity, View, Dimensions } from "react-native";
import GlowingImage from "./animations/GlowingImage";

type BackButtonProps = {
  onPress: () => void;
  customStyles?: {};
  bgSource: any;
};

const { width, height } = Dimensions.get("window");

const BackButton: React.FC<BackButtonProps> = ({
  onPress = () => {},
  customStyles = {},
  bgSource,
}) => {
  if (!bgSource) {
    return null;
  }

  const handlePress = () => {
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[styles.container, customStyles]}
    >
      <View style={{width: 100, height: 100}}>
        <Image
          source={bgSource}
          style={{
            zIndex: 999,
            position: "absolute",
            top: -20,
            left: -10,
            width: 120,
            height: 100,
          }}
          resizeMode="contain"
        />
        <GlowingImage
            source={bgSource}
            imgStyle={{
                top: -12,
                transform: 'scale(1.15)'
            }}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    position: "absolute",
    width: width,
    height: height
  },
});

export default BackButton;
