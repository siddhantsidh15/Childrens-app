import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { getScores, Score } from "../utils/scoreStorage";

const ScoreboardScreen: React.FC = () => {
  const { theme } = useTheme();
  const [scores, setScores] = useState<Score[]>([]);

  useEffect(() => {
    const loadScores = async () => {
      const data = await getScores();
      setScores(data);
    };
    loadScores();
  }, []);

  const renderScore = ({ item }: { item: Score }) => (
    <View
      className={`p-4 m-2 rounded ${theme === "dark" ? "bg-gray-800" : "bg-gray-200"}`}
    >
      <Text className={`${theme === "dark" ? "text-white" : "text-black"}`}>
        Level {item.levelId}: {item.score} points on{" "}
        {new Date(item.date).toLocaleDateString()}
      </Text>
    </View>
  );

  return (
    <View className={`flex-1 ${theme === "dark" ? "bg-gray-900" : "bg-white"}`}>
      <Text
        className={`text-2xl p-4 ${theme === "dark" ? "text-white" : "text-black"}`}
      >
        Scoreboard
      </Text>
      <FlatList
        data={scores}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderScore}
      />
    </View>
  );
};

export default ScoreboardScreen;
