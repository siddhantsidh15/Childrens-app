import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useTheme } from "@context/ThemeContext";
import { getAllLevels } from "../config/levels";
import { RouteProp } from '@react-navigation/native';
import AnimatedButton from "@components/AnimatedButton";
import { navigate } from "@utils/navigation";
import { RootStackParamList } from "@utils/navigation";

type LevelsScreenProps = {
  route?: RouteProp<RootStackParamList, 'Levels'>;
};

const LevelsScreen: React.FC<LevelsScreenProps> = ({route, ...props}) => {
  const { theme } = useTheme();
  const { levelNumber } = route?.params || {};
  const levels = getAllLevels();

  return (
    <View className={`flex-1 ${theme === "dark" ? "bg-gray-900" : "bg-white"}`}>
        <AnimatedButton
        title="Go to Levels"
        useFor="BACK"
        onPress={() => navigate("LevelMap")}
        />
      <Text
        className={`text-2xl p-4 ${theme === "dark" ? "text-white" : "text-black"}`}
      >
        Levels {levelNumber}
      </Text>
    </View>
  );
};

export default LevelsScreen;
