import React, { useMemo } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import BackgroundWrapper from "./BackgroundWrapper";
import loading_screen from "@assets/images/common/loading_screen.png";
import { FloatingEmitterSvg } from "./animations/FloatingSvg";
import SnowflakeIcon from "./animations/Snowflake";
import LoaderProgressBar from "./animations/LoaderProgressBar";

type LoadingScreenProps = {
  message?: string;
};

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  message = "Loading...",
}) => {
  const memoizedSnowflakes = useMemo(() => {
    return (
      <FloatingEmitterSvg
        Element={(props: any) => <SnowflakeIcon size={20} {...props} />}
        count={70}
        loop={true}
        isRandomColor={false}
        speedRange={[7000, 10000]}
        fromTop={true}
        baseColor="#cbf7ffff"
      />
    );
  }, []);

  const loadingProgress = useMemo(() => {
    return <LoaderProgressBar style={{
        top: 250
    }}/>;
  }, []);

  return (
    <BackgroundWrapper
      backgroundImage={loading_screen}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 999,
      }}
    >
      {loadingProgress}
      {memoizedSnowflakes}
    </BackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 320,
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: "center",
    backgroundColor: "rgba(15, 23, 42, 0.95)",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  message: {
    marginTop: 16,
    fontSize: 16,
    color: "#e2e8f0",
    textAlign: "center",
  },
});

export default LoadingScreen;
