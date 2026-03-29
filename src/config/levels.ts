export interface Question {
  question: string;
  answer: string;
  audio?: string;
  image?: string;
}

export interface Level {
  id: number;
  name: string;
  questions: Question[];
}

export const levels: Level[] = [
  {
    id: 1,
    name: "Level 1",
    questions: [
      {
        question: "What is the capital of France?",
        answer: "Paris",
        audio: "paris.mp3",
        image: "paris.png",
      },
      {
        question: "What is 2 + 2?",
        answer: "4",
      },
    ],
  },
  {
    id: 2,
    name: "Level 2",
    questions: [
      {
        question: "What is the largest planet?",
        answer: "Jupiter",
        image: "jupiter.png",
      },
    ],
  },
  // Add more levels here
];

export const getLevelById = (id: number): Level | undefined => {
  return levels.find((level) => level.id === id);
};

export const getAllLevels = (): Level[] => {
  return levels;
};
