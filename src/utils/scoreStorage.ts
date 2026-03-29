import AsyncStorage from "@react-native-async-storage/async-storage";

const SCORES_KEY = "crossword_scores";

export interface Score {
  levelId: number;
  score: number;
  date: string;
}

export const saveScore = async (
  levelId: number,
  score: number
): Promise<void> => {
  try {
    const existingScores = await getScores();
    const newScore: Score = {
      levelId,
      score,
      date: new Date().toISOString(),
    };
    existingScores.push(newScore);
    await AsyncStorage.setItem(SCORES_KEY, JSON.stringify(existingScores));
  } catch (error) {
    console.error("Error saving score:", error);
  }
};

export const getScores = async (): Promise<Score[]> => {
  try {
    const scoresJson = await AsyncStorage.getItem(SCORES_KEY);
    return scoresJson ? JSON.parse(scoresJson) : [];
  } catch (error) {
    console.error("Error getting scores:", error);
    return [];
  }
};

export const getBestScoreForLevel = async (
  levelId: number
): Promise<number | null> => {
  const scores = await getScores();
  const levelScores = scores.filter((s) => s.levelId === levelId);
  if (levelScores.length === 0) return null;
  return Math.max(...levelScores.map((s) => s.score));
};
