import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  Progress,
  getProgress,
  saveProgress,
  unlockLevel,
  setPlayerName,
  updateHighScore,
} from "../utils/progressStorage";

interface ProgressContextType {
  progress: Progress;
  setProgress: (progress: Partial<Progress>) => Promise<void>;
  unlockLevel: (levelType: string, levelNumber: number) => Promise<void>;
  setPlayerName: (name: string) => Promise<void>;
  updateHighScore: (score: number) => Promise<void>;
  refreshProgress: () => Promise<void>;
}

const ProgressContext = createContext<ProgressContextType | undefined>(
  undefined
);

export const ProgressProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [progress, setProgressState] = useState<Progress>({
    playerName: "Player",
    playerHighScore: 0,
    levels: new Map([["Animals", 0]]),
  });

  const loadProgress = async () => {
    const data = await getProgress();
    setProgressState(data);
  };

  useEffect(() => {
    loadProgress();
  }, []);

  const setProgress = async (newProgress: Partial<Progress>) => {
    await saveProgress(newProgress);
    await loadProgress(); // Refresh after save
  };

  const unlockLevelFunc = async (levelType: string, levelNumber: number) => {
    await unlockLevel(levelType, levelNumber);
    await loadProgress();
  };

  const setPlayerNameFunc = async (name: string) => {
    await setPlayerName(name);
    await loadProgress();
  };

  const updateHighScoreFunc = async (score: number) => {
    await updateHighScore(score);
    await loadProgress();
  };

  const refreshProgress = async () => {
    await loadProgress();
  };

  return (
    <ProgressContext.Provider
      value={{
        progress,
        setProgress,
        unlockLevel: unlockLevelFunc,
        setPlayerName: setPlayerNameFunc,
        updateHighScore: updateHighScoreFunc,
        refreshProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within a ProgressProvider");
  }
  return context;
};
