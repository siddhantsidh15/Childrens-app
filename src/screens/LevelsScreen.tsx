import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useTheme } from "@context/ThemeContext";
import { getAllLevels } from "../config/levels";
import { RouteProp } from "@react-navigation/native";
import { goBack } from "@utils/navigation";
import { RootStackParamList } from "@utils/navigation";
import GameEngineWrapper from "@components/levels/CatchVowels";
import BackButton from "@components/BackButton";
import backImg from "@assets/images/common/back.png";

type LevelsScreenProps = {
  route?: RouteProp<RootStackParamList, "Levels">;
};

const LevelsScreen: React.FC<LevelsScreenProps> = ({ route, ...props }) => {
  const { theme } = useTheme();
  const { levelNumber = 1} = route?.params || {};
  const levels = getAllLevels();

  return (
    <View className={`flex-1 ${theme === "dark" ? "bg-gray-900" : "bg-white"}`}>
      <BackButton
        onPress={() => goBack()}
        customStyles={{
          width: "100%",
          height: "100%",
          position: "static",
        }}
        bgSource={backImg}
      />
      <Text
        className={`text-2xl p-4 ${theme === "dark" ? "text-white" : "text-black"}`}
      >
        Levels {levelNumber}
      </Text>
      <GameEngineWrapper />
    </View>
  );
};

export default LevelsScreen;
