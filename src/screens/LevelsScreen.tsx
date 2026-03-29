import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { getAllLevels } from "../config/levels";

const LevelsScreen: React.FC = () => {
  const { theme } = useTheme();
  const levels = getAllLevels();

  const renderLevel = ({ item }: { item: (typeof levels)[0] }) => (
    <TouchableOpacity
      className={`p-4 m-2 rounded ${theme === "dark" ? "bg-gray-800" : "bg-gray-200"}`}
    >
      <Text className={`${theme === "dark" ? "text-white" : "text-black"}`}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className={`flex-1 ${theme === "dark" ? "bg-gray-900" : "bg-white"}`}>
      <Text
        className={`text-2xl p-4 ${theme === "dark" ? "text-white" : "text-black"}`}
      >
        Levels
      </Text>
      <FlatList
        data={levels}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderLevel}
      />
    </View>
  );
};

export default LevelsScreen;
