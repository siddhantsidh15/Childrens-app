import { createNavigationContainerRef } from "@react-navigation/native";

// 1. Define your screens and their expected params
export type RootStackParamList = {
  Home: undefined;
  Levels: { levelNumber: number, levelName?: string } | undefined;
  LevelMap: { theme?: string } | undefined;
  Profile: { userId: string };
  Scoreboard: undefined;
};

// 2. Pass the type to the ref
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export const navigate = <RouteName extends keyof RootStackParamList>(
  name: RouteName,
  params?: RootStackParamList[RouteName]
) => {
  if (navigationRef.isReady()) {
    (navigationRef.navigate as any)(name, params);
  }
};

export const goBack = () => {
  if (navigationRef.isReady()) {
    navigationRef.goBack();
  }
};

export const reset = <RouteName extends keyof RootStackParamList>(
  name: RouteName,
  params?: RootStackParamList[RouteName]
) => {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name: name as any, params: params as any }],
    });
  }
};