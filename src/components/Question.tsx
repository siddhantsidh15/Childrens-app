import React from "react";
import { View, Text } from "react-native";
import { useTheme } from "../context/ThemeContext";

interface QuestionProps {
  question: string;
  answer?: string;
}

const Question: React.FC<QuestionProps> = ({ question, answer }) => {
  const { theme } = useTheme();

  return (
    <View
      className={`p-4 rounded ${theme === "dark" ? "bg-gray-800" : "bg-gray-200"}`}
    >
      <Text
        className={`text-lg font-semibold ${theme === "dark" ? "text-white" : "text-black"}`}
      >
        {question}
      </Text>
      {answer && (
        <Text
          className={`text-base mt-2 ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}
        >
          Answer: {answer}
        </Text>
      )}
    </View>
  );
};

export default Question;
