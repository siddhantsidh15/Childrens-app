import React, { useEffect, useMemo } from "react";
import { View, Image } from "react-native";
import { useTheme } from "@context/ThemeContext";
import AnimatedButton from "@components/AnimatedButton";
import BackgroundWrapper from "@components/BackgroundWrapper";
import { navigate } from "@utils/navigation";
import { useLoader } from "@context/LoadingContext";

// assets
import levels_dino from "@assets/images/homeScreen/levels_dino.png";
import levels_map from "@assets/images/homeScreen/levels_map.png";
import bg_home from "@assets/images/homeScreen/bg_home.png";
import { FloatingEmitterSvg } from "@components/animations/FloatingSvg";
import BalloonSVG from "@components/animations/Balloons";
import AssetLoader from "@components/AssetLoader";
// import { FloatingEmitterImage } from "@components/animations/FloatingImages";
// import baloon from "@assets/images/common/baloon.png";

const HomeScreen: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const {showLoader, hideLoader} = useLoader()

  useEffect(() => {
    showLoader('.....Heyy')
    setTimeout(() => {
      hideLoader();
    }, 3000);
  }, []);

  const memoIzedAnimation = useMemo(() => {
    return (
      <FloatingEmitterSvg
        Element={BalloonSVG}
        count={10}
        isRandomColor={true}
        loop={true}
        speedRange={[7000, 10000]}
        fromTop={true}
      />
    );
  }, []);

  return (
    <AssetLoader assets={[levels_dino, levels_map, bg_home]}>
      <BackgroundWrapper backgroundImage={bg_home}>
        {memoIzedAnimation}
        {/* <Text
        className={`text-xl mb-4 ${theme === "dark" ? "text-white" : "text-black"}`}
      >
        Current Theme: {theme}
      </Text>
      <TouchableOpacity
        onPress={toggleTheme}
        className="bg-blue-500 px-4 py-2 rounded"
      >
        <Text className="text-white">Toggle Theme</Text>
      </TouchableOpacity> */}
        {/* <FloatingEmitterImage
        images={[baloon]}
        count={50}
        minWidth={100}
        maxWidth={200}
        isRandomColor={true} 
        rotateImg={true}
        /> */}
        <View
          style={{ height: "100%", justifyContent: "center", gap: 10 }}
          className={`${theme === "dark" ? "" : ""}`}
        >
          <AnimatedButton
            title="Go to Levels"
            useFor="LEVELS"
            onPress={() => navigate("LevelMap")}
          >
            <View style={{ width: 60, height: 50, position: "absolute" }}>
              <Image
                source={levels_dino}
                style={{
                  width: 100,
                  height: 100,
                  position: "absolute",
                  left: "130%",
                  top: -60,
                  transform: "scale(1.6)",
                }}
              />
              <Image
                source={levels_map}
                style={{
                  width: 100,
                  height: 100,
                  position: "absolute",
                  right: "220%",
                  top: -40,
                }}
              />
            </View>
          </AnimatedButton>

          <AnimatedButton
            title="Go to Scoreboard"
            useFor="SCOREBOARD"
            onPress={() => navigate("Scoreboard")}
          />
          <AnimatedButton
            title="PROFILE"
            useFor="PROFILE"
            onPress={() => navigate("Profile")}
          />
        </View>
      </BackgroundWrapper>
    </AssetLoader>
  );
};

export default HomeScreen;
