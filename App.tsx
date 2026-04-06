import "react-native-reanimated";
import "./global.css";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ThemeProvider } from "./src/context/ThemeContext";
import HomeScreen from "./src/screens/HomeScreen";
import LevelsScreen from "./src/screens/LevelsScreen";
import ScoreboardScreen from "./src/screens/ScoreboardScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { LoaderProvider } from "@context/LoadingContext";
import { LevelMap } from "@screens/LevelsMap";
import { ProgressProvider } from "@context/ProgressContext";
import { navigationRef } from "@utils/navigation";

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="LevelMap" component={LevelMap} />
      <Stack.Screen name="Levels" component={LevelsScreen} />
      <Stack.Screen name="Scoreboard" component={ScoreboardScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LoaderProvider>
          <ProgressProvider>
            <SafeAreaView style={{ flex: 1 }}>
              <NavigationContainer ref={navigationRef}>
                <AppNavigator />
              </NavigationContainer>
            </SafeAreaView>
          </ProgressProvider>
        </LoaderProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
