# Crossword Puzzle App

A React Native app for playing crossword puzzles with different difficulty levels, dark/light mode toggle, score tracking, and multimedia support.

## Features

- ✅ **Dark/Light Mode Toggle** - Switch between light and dark themes
- ✅ **Tab Navigation** - Navigate between Home, Levels, and Scoreboard
- ✅ **Level Configuration** - Extensible config file for different puzzle levels
- ✅ **Scoreboard** - Track your scores for each level
- ✅ **Levels Board** - View all available levels
- ✅ **Media Support** - Audio and image support for questions
- ✅ **Animations** - Smooth animations powered by Reanimated
- ✅ **Styling** - Tailwind CSS styling via NativeWind

## Project Structure

```
src/
├── screens/
│   ├── HomeScreen.tsx          # Home screen with theme toggle
│   ├── LevelsScreen.tsx        # View all levels
│   └── ScoreboardScreen.tsx    # View scores
├── components/
│   ├── PuzzleTab.tsx           # Puzzle tab component
│   └── Question.tsx            # Question display component
├── config/
│   └── levels.ts               # Level and question configuration
├── context/
│   └── ThemeContext.tsx        # Theme provider and hook
└── utils/
    └── scoreStorage.ts         # Score management utilities

assets/
├── audio/                      # Audio files for questions
├── images/                     # Images for questions
└── ...

App.tsx                         # Main app component with navigation
global.css                      # Tailwind CSS global styles
tailwind.config.js             # Tailwind configuration
babel.config.js                # Babel configuration
metro.config.js                # Metro configuration
```

## Getting Started

### Installation

```bash
npm install
```

### Running the App

**Expo Go (easiest)**

```bash
npm run start
```

**iOS**

```bash
npm run ios
```

**Android**

```bash
npm run android
```

**Web**

```bash
npm run web
```

## Adding Levels

Edit `src/config/levels.ts` to add new levels and questions:

```typescript
export const levels: Level[] = [
  {
    id: 3,
    name: "Level 3",
    questions: [
      {
        question: "What is the Eiffel Tower?",
        answer: "Monument",
        audio: "eiffel.mp3",
        image: "eiffel.png",
      },
    ],
  },
];
```

## Adding Media Assets

Place your audio and image files in:

- **Audio**: `assets/audio/` (referenced as `'filename.mp3'` in config)
- **Images**: `assets/images/` (referenced as `'filename.png'` in config)

## Tech Stack

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **TypeScript** - Type safety
- **NativeWind** - Tailwind CSS for React Native
- **Reanimated** - Advanced animations
- **React Navigation** - Tab-based navigation
- **AsyncStorage** - Local data persistence

## Usage Examples

### Use Theme Hook

```typescript
import { useTheme } from "./src/context/ThemeContext";

const { theme, toggleTheme } = useTheme();
```

### Access Levels

```typescript
import { getLevelById, getAllLevels } from "./src/config/levels";

const level = getLevelById(1);
const allLevels = getAllLevels();
```

### Manage Scores

```typescript
import {
  saveScore,
  getScores,
  getBestScoreForLevel,
} from "./src/utils/scoreStorage";

await saveScore(1, 100);
const scores = await getScores();
const best = await getBestScoreForLevel(1);
```

## Future Enhancements

- Add more animation effects using Reanimated
- Implement puzzle game logic
- Add sound effects and background music
- Create leaderboard system
- Add difficulty settings
- Implement achievements/badges


<img width="631" height="1026" alt="Screenshot 2026-05-05 at 12 44 45 PM" src="https://github.com/user-attachments/assets/4171c32a-a160-40e7-9125-e93b4f08ce6d" />
<img width="631" height="1026" alt="Screenshot 2026-05-05 at 12 43 39 PM" src="https://github.com/user-attachments/assets/bd36228b-374e-41ab-9720-14b62ff543ea" />
<img width="642" height="854" alt="Screenshot 2026-05-05 at 12 51 37 PM" src="https://github.com/user-attachments/assets/9f3260fd-957f-47f9-a951-417b08afe2b9" />




