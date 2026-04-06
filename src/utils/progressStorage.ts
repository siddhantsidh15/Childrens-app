import AsyncStorage from "@react-native-async-storage/async-storage";

const PROGRESS_KEY = "crossword_progress";

export interface LevelProgress {
  levelType: string;
  levelNumber: number;
}

export interface Progress {
  playerName: string;
  playerHighScore: number;
  levels: Map<string, number>; // Map of levelType to highest levelNumber
}

export const defaultProgress: Progress = {
  playerName: "Player",
  playerHighScore: 0,
  levels: new Map([["DEFAULT", 5]]), // Start with level 1 unlocked for Animals
};

export const saveProgress = async (
  progress: Partial<Progress>
): Promise<void> => {
  try {
    const existingProgress = await getProgress();
    const updatedProgress = { ...existingProgress, ...progress };
    // Convert Map to object for JSON storage
    const progressToSave = {
      ...updatedProgress,
      levels: Object.fromEntries(updatedProgress.levels),
    };
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progressToSave));
  } catch (error) {
    console.error("Error saving progress:", error);
  }
};

export const getProgress = async (): Promise<Progress> => {
  try {
    const progressJson = await AsyncStorage.getItem(PROGRESS_KEY);
    if (progressJson) {
      const parsed = JSON.parse(progressJson);
      return {
        ...defaultProgress,
        ...parsed,
        levels: new Map(Object.entries(parsed.levels || {})),
      };
    }
    return defaultProgress;
  } catch (error) {
    console.error("Error getting progress:", error);
    return defaultProgress;
  }
};

export const unlockLevel = async (
  levelType: string,
  levelNumber: number
): Promise<void> => {
  const progress = await getProgress();
  const current = progress.levels.get(levelType) || 0;
  if (current < levelNumber) {
    progress.levels.set(levelType, levelNumber);
    await saveProgress(progress);
  }
};

export const setPlayerName = async (name: string): Promise<void> => {
  await saveProgress({ playerName: name });
};

export const updateHighScore = async (score: number): Promise<void> => {
  const progress = await getProgress();
  if (score > progress.playerHighScore) {
    await saveProgress({ playerHighScore: score });
  }
};

export const resetProgress = async (): Promise<void> => {
  await AsyncStorage.removeItem(PROGRESS_KEY);
};
