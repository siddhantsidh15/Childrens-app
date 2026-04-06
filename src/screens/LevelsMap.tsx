import BackgroundWrapper from "@components/BackgroundWrapper";
import React, { useEffect, useMemo, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { navigate, reset } from "@utils/navigation";

const { width, height } = Dimensions.get("window");
import igloo from "@assets/images/common/igloo.png";
import level_stone from "@assets/images/common/level_stone.png";
import lock from "@assets/images/common/lock_2.png";
import back from "@assets/images/common/back.png";
import igloo_locked from "@assets/images/common/igloo_locked.png";
import snowman_hat from "@assets/images/common/snowman_hat.png";
import snow_bg from "@assets/images/levels/snowy.png";
import snowman from "@assets/images/common/snowman.png";
import AnimatedButton from "@components/AnimatedButton";
import { FloatingEmitterSvg } from "@components/animations/FloatingSvg";
import SnowflakeIcon from "@components/animations/Snowflake";
import { useLoader } from "@context/LoadingContext";
import { defaultProgress, getProgress, Progress } from "@utils/progressStorage";
import GlowingImage from "@components/animations/GlowingImage";
import AssetLoader from "@components/AssetLoader";
import BackButton from "@components/BackButton";

// --- CONFIGURATION ---
const LEVEL_COUNT = 45;
const STEP_HEIGHT = 120; // ⚡️ DECREASED: Levels are now closer together
const VERTICAL_OFFSET = 120;
const MAP_HEIGHT_DEFAULT = LEVEL_COUNT * STEP_HEIGHT + VERTICAL_OFFSET * 2;

const AMPLITUDE = width * 0.32;
const WAVELENGTH = 450;
const CENTER_X = width / 2;

// Math helper to get X based on Y
const getX = (y: number) => {
  return CENTER_X + Math.sin(y / (WAVELENGTH / (2 * Math.PI))) * AMPLITUDE;
};

export const LevelMap = () => {
  const scrollViewRef = useRef<ScrollView>(null);
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const { showLoader, hideLoader } = useLoader();
  useEffect(() => {
    showLoader(".....Heyy");
    const loadProgress = async () => {
      const storedProgress = await getProgress();
      if (storedProgress.levels) {
        const targetLevel = storedProgress.levels.get("DEFAULT") ?? 1;
        const scrollToY = (targetLevel - 2) * STEP_HEIGHT;
        setProgress(storedProgress);
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({
            y: scrollToY,
            animated: true,
          });
          hideLoader();
        }, 2500);
      }
    };
    loadProgress();
  }, []);
  const MAP_HEIGHT = useMemo(() => {
    if (progress.levels.get("DEFAULT") !== undefined) {
      if (progress.levels.get("DEFAULT") === 0) {
        return height;
      }
      return (
        MAP_HEIGHT_DEFAULT -
        (LEVEL_COUNT - 4 - (progress.levels.get("DEFAULT") ?? 0)) * STEP_HEIGHT
      );
    }
    return MAP_HEIGHT_DEFAULT;
  }, [progress.levels]);
  const memoizedSnowflakes = useMemo(() => {
    return (
      <FloatingEmitterSvg
        Element={SnowflakeIcon}
        count={50}
        loop={true}
        isRandomColor={false}
        speedRange={[7000, 10000]}
        fromTop={true}
        baseColor="#7fecffff"
      />
    );
  }, []);

  const decorativeAssets = useMemo(() => {
    const assets = [];
    const spacing = 250; // Distance between decoration groups
    const roadWidth = 80; // Total width of your SVG road to avoid overlap

    for (let y = 150; y < MAP_HEIGHT - 200; y += spacing) {
      // Randomize Y slightly so they aren't in a perfect vertical line
      const randomY = y + (Math.random() * 100 - 50);
      const centerX = getX(randomY);

      // Randomly pick Left or Right side of the road
      const isRight = Math.random() > 0.5;

      // Calculate X: Road center + (half road width + some random margin)
      const margin = 30 + Math.random() * 60;
      const finalX = isRight
        ? centerX + roadWidth + margin
        : centerX - roadWidth - margin;

      assets.push({
        id: `deco-${y}`,
        x: finalX,
        y: randomY,
        type: Math.random() > 0.5 ? "igloo" : "snowman", // Randomize asset type
        scale: 0.6 + Math.random() * 0.4, // Random sizes for variety
      });
    }
    return assets;
  }, []);

  const snowMan = useMemo(() => {
    return (
      <>
        <GlowingImage
        glowColor="#FFD700"
          source={snowman_hat}
          imgStyle={{
            width: 100,
            height: 100,
            position: "absolute",
            transform: "scale(2.6)",
          }}
        />
        <Image
          source={snowman_hat}
          style={{
            width: 100,
            height: 100,
            position: "absolute",
            transform: "scale(1.4)",
          }}
        />
      </>
    );
  }, []);

  const snowManCurrentLevel = useMemo(() => {
    return (
      <>
        <GlowingImage
          glowColor="#23b9ffff"
          source={snowman_hat}
          imgStyle={{
            width: 100,
            height: 100,
            position: "absolute",
            transform: "scale(3.8)",
          }}
        />
        <Image
          source={snowman_hat}
          style={{
            width: 100,
            height: 100,
            position: "absolute",
            transform: "scale(2)",
          }}
        />
      </>
    );
  }, []);
  const iglooImg = useMemo(() => {
    return (
      <>
        <Image
          source={igloo}
          resizeMode="contain"
          style={{
            width: 100,
            height: 100,
            position: "absolute",
            overflow: "visible",
            transform: "scale(2.3)",
            left: 40,
          }}
        />
        <Image
          source={lock}
          resizeMode="contain"
          style={{
            width: 100,
            height: 100,
            position: "absolute",
            overflow: "visible",
            transform: "scale(1.7) rotate(-20deg)",
            left: 90,
            top: -10
          }}
        />
      </>
    );
  }, []);

  const renderDecorations = () => {
    return decorativeAssets.map((asset) => (
      <View
        key={asset.id}
        style={{
          position: "absolute",
          left: asset.x - 40,
          top: asset.y - 40,
          zIndex: 5, // Above road, below level nodes
          transform: [{ scale: asset.scale }],
        }}
      >
        <Image
          source={asset.type === "igloo" ? level_stone : snowman}
          style={{ zIndex:999, width: 80, height: 80, opacity: 0.85, transform: `rotate(${asset.type === "igloo" ? '0deg' : `${Math.random()*10}deg`})` }}
          resizeMode="contain"
        />
      </View>
    ));
  };

  const levels = Array.from({ length: LEVEL_COUNT }, (_, i) => i + 1);

  const generatePath = () => {
    let path = `M ${getX(0)} 0`;
    for (let y = 0; y <= MAP_HEIGHT; y += 5) {
      path += ` L ${getX(y)} ${y}`;
    }
    return path;
  };

  return (
    <AssetLoader assets={[snow_bg, igloo, snowman_hat, snowMan, igloo_locked, lock, snowman, level_stone, back ]}>
      <BackgroundWrapper backgroundImage={snow_bg}>
        {memoizedSnowflakes}
        <ScrollView
          style={styles.outerContainer}
          contentContainerStyle={{ height: MAP_HEIGHT }}
          showsVerticalScrollIndicator={false}
          ref={scrollViewRef}
        >
          <View style={styles.mapContainer}>
            {/* SVG Background Layer */}
            <View style={StyleSheet.absoluteFill}>
              <Svg height={MAP_HEIGHT} width={width}>
                {/* 1. THE SHADOW LAYER (New) */}
                {/* We use the same path but offset it slightly and give it a darker, transparent blue */}
                <Path
                  d={generatePath()}
                  translateY={4} // Shifts the shadow down for depth
                  translateX={2} // Shifts it slightly right
                  fill="none"
                  stroke="#8BBAD9"
                  strokeWidth="82" // Slightly wider than the glow to catch the edge
                  strokeLinecap="round"
                  opacity={0.2}
                />

                {/* 2. The Bottom "Glow" / Outer Soft Edge */}
                <Path
                  d={generatePath()}
                  fill="none"
                  stroke="#A5D8FF"
                  strokeWidth="80"
                  strokeLinecap="round"
                  opacity={0.4}
                />

                {/* 3. Main Snowy Road Surface */}
                <Path
                  d={generatePath()}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="64"
                  strokeLinecap="round"
                />

                {/* 4. Center Path Detail */}
                <Path
                  d={generatePath()}
                  fill="none"
                  stroke="#D0EFFF"
                  strokeWidth="3"
                  strokeDasharray="15, 20"
                  strokeLinecap="round"
                  opacity={0.8}
                />
              </Svg>
            </View>
            {<BackButton onPress={() => reset("Home")} bgSource={back}/>}
            {/* Milestones Layer */}
            {renderDecorations()}
            {levels.map((level) => {
              if (level > (progress?.levels.get("DEFAULT") ?? 0) + 6) {
                return null;
              }
              // Calculate Y position based on level index
              const y = (level - 1) * STEP_HEIGHT + VERTICAL_OFFSET;
              const x = getX(y);

              return (
                <TouchableOpacity
                  key={level}
                  style={[styles.levelNode, { left: x - 30, top: y - 30 }]}
                  onPress={() => {
                    if(level - 1 > (progress?.levels.get("DEFAULT") ?? 0)){
                      return
                    }
                    navigate("Levels", { levelNumber: level });
                    console.log(`Level ${level} pressed`);
                  }}
                >
                  <View style={styles.stone}>
                    {level - 1 <= (progress?.levels.get("DEFAULT") ?? 0) ? (
                      <React.Fragment>
                        {level <= (progress?.levels.get("DEFAULT") ?? 0)  ? snowMan : snowManCurrentLevel}
                        <Text style={[styles.levelText, level === (progress?.levels.get("DEFAULT") ?? 0) + 1 ? {top: 68, fontSize : 28} : {}]}>{level}</Text>
                      </React.Fragment>
                    ) : (
                      <React.Fragment>
                        {iglooImg}
                        <Text style={styles.lockedLevelText}>{level}</Text>
                      </React.Fragment>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </BackgroundWrapper>
    </AssetLoader>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
  },
  mapContainer: {
    width: "100%",
    height: "100%",
  },
  levelNode: {
    position: "absolute",
    width: 60, // Match your image width
    height: 60, // Match your image height
    zIndex: 10,
    marginTop: -20,
    marginLeft: -20
  },
  stone: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    overflow: "visible"
  },
  levelText: {
    color: "#1A1A1A",
    fontWeight: "900",
    fontSize: 24,
    fontFamily: "System",
    position: "absolute",
    top: 53,
    textShadowColor: "#9a9a9aff", // Darker version of the text color
    textShadowRadius: 10, // Sharp shadow for 3D eff
  },
  lockedLevelText: {
    color: "#383838ff", // Slightly off-white for a premium look
    fontWeight: "900",
    fontSize: 42, // Slightly larger
    fontFamily: "System",
    position: "absolute",
    top: 10,
    left: 60,
    opacity: 0.4,
    // High contrast "Pop" effect
    textShadowColor: "#9a9a9aff",
    textShadowRadius: 10,
  },
});
