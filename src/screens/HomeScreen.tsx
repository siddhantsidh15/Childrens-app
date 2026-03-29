import React from "react";
import { View, Text, TouchableOpacity , Image} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { HomeScreenNavigationProp } from "../types/types";
import AnimatedButton from "../components/AnimatedButton";
import BackgroundWrapper from "@components/BackgroundWrapper";

// assets
import levels_dino from "@assets/images/homeScreen/levels_dino.png";
import levels_map from "@assets/images/homeScreen/levels_map.png";
import bg_home from "@assets/images/homeScreen/bg_home.png";

type Props = {
  navigation: HomeScreenNavigationProp;
};

const HomeScreen: React.FC<Props> = ({navigation}) => {
  const { theme, toggleTheme } = useTheme();

  return (<BackgroundWrapper backgroundImage={bg_home}>
    <View
      className={`flex-1 justify-center items-center h-full ${theme === "dark" ? "bg-gray-900" : "bg-white"}`}
    >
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
      <View style={{display: 'flex', flexGrow: 1, height: '100%'}}>
      <AnimatedButton
        title="Go to Levels"
        useFor="LEVELS"
        onPress={() => navigation.navigate('Levels')}
      >
        <View style={{ width: 60, height: 50, position: 'absolute'}}>
            <Image 
            source={levels_dino} 
            style={{ width: 100, height: 100, position: 'absolute', left: '130%', top: -60, transform: 'scale(1.6)' }} 
            />
            <Image 
            source={levels_map} 
            style={{ width: 100, height: 100, position: 'absolute', right: '220%', top: -40 }} 
            />
        </View>
      </AnimatedButton>
      
      <AnimatedButton
        title="Go to Scoreboard"
        useFor="SCOREBOARD"
        onPress={() => navigation.navigate('Scoreboard')}
      />
      <AnimatedButton
        title="PROFILE"
        useFor="PROFILE"
        onPress={() => navigation.navigate('Profile')}
      />
    </View>
    </View>
    </BackgroundWrapper>
  );
};

export default HomeScreen;
