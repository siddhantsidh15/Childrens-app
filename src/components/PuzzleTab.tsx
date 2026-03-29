import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface PuzzleTabProps {
  name: string;
  onPress: () => void;
}

const PuzzleTab: React.FC<PuzzleTabProps> = ({ name, onPress }) => {
  const { theme } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-1 p-3 m-2 rounded ${theme === "dark" ? "bg-blue-700" : "bg-blue-500"}`}
    >
      <Text className="text-white text-center">{name}</Text>
    </TouchableOpacity>
  );
};

export default PuzzleTab;
