import React, { useEffect, useRef } from "react";
import { Image, StyleSheet, Dimensions, View, Text } from "react-native"; // Added Dimensions
import {
  GameEngine,
  GameEngineSystem,
  TouchEvent,
} from "react-native-game-engine";

import bucket from "@assets/images/levels/bukcet.png";
import snowman from "@assets/images/levels/snowma.png";

// Get screen width for bounds
const { width: SCREEN_WIDTH, height } = Dimensions.get("window");
const BUCKET_WIDTH = 120;

// 1. Define the shape of your Entity
interface BucketEntity {
  position: [number, number];
  renderer: React.ComponentType<any>;
}

interface AlphabetEntity {
  position: [number, number];
  char: string;
  speed: number;
  renderer: React.ComponentType<any>;
}

interface GameEntities {
  bucket: BucketEntity;
  [key: string]: any; // This allows us to add "letter_1", "letter_2", etc.
}

// 3. Updated System Function with Clamping
export const MoveBucket: GameEngineSystem<GameEntities> = (
  entities,
  { touches }
) => {
  const move = touches.find((x: TouchEvent) => x.type === "move");

  if (move && entities.bucket) {
    // Calculate the new X position
    let nextX = entities.bucket.position[0] + move.delta.pageX * 0.8;

    // CLAMPING LOGIC:
    // Math.max(0, ...) prevents moving past the left edge
    // Math.min(..., SCREEN_WIDTH - BUCKET_WIDTH) prevents moving past the right edge
    const clampedX = Math.max(0, Math.min(nextX, SCREEN_WIDTH - BUCKET_WIDTH));

    entities.bucket.position = [
      clampedX, // Update X with bounds check
      entities.bucket.position[1], // Y remains strictly locked
    ];
  }

  return entities;
};

// 4. Typed Renderer
interface RendererProps {
  position: [number, number];
}

export const BucketRenderer = ({ position }: RendererProps) => {
  return (
    <Image
      source={snowman}
      resizeMode="contain"
      style={[
        styles.bucket,
        {
          left: position[0],
          top: position[1],
        },
      ]}
    />
  );
};

export default function GameEngineWrapper(props: any) {
  const { onAction = () => {}, position, children } = props;

  // 2. Create a ref to store the ID of the last processed letter
  // We use the letter ID (like letter_60) because the same letter 'A'
  // might fall twice, and we want to catch both, but only once per letter.
  const lastProcessedId = useRef<string | null>(null);

  const onEvent = (e: any) => {
    // 3. Only proceed if this is a CATCH/MISSED event AND it's a new entity ID
    if (
      (e.type === "CATCH" || e.type === "MISSED") &&
      e.id !== lastProcessedId.current
    ) {
      // Update the ref so we don't log this specific instance again
      lastProcessedId.current = e.id;

      console.log(`>>>> Unique Event: ${e.type} - ${e.char}`);
      onAction(e);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <GameEngine
        style={styles.container}
        systems={[MoveBucket, FallingAlphabets]} // Both systems running!
        onEvent={onEvent}
        entities={{
          bucket: {
            position: [SCREEN_WIDTH / 2 - BUCKET_WIDTH / 2, height - 210],
            renderer: BucketRenderer,
          },
        }}
      >
        {children}
      </GameEngine>
    </View>
  );
}

let frameCount = 0;

export const FallingAlphabets: GameEngineSystem<GameEntities> = (
  entities,
  { dispatch }
) => {
  frameCount++;

  // 1. SPAWN LOGIC
  if (frameCount % 60 === 0) {
    const id = `letter_${frameCount}`;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    entities[id] = {
      position: [Math.random() * (SCREEN_WIDTH - 50), -50],
      char: chars.charAt(Math.floor(Math.random() * chars.length)),
      speed: Math.random() * 2 + 2,
      scale: 1, // New: for shrinking
      opacity: 1, // New: for fading
      status: "falling", // New: to track state
      renderer: AlphabetRenderer,
    };
  }

  // 2. MOVEMENT & ANIMATION LOGIC
  Object.keys(entities).forEach((key) => {
    if (key.startsWith("letter_")) {
      const entity = entities[key];

      if (entity.status === "falling") {
        entity.position[1] += entity.speed;

        // COLLISION CHECK
        const bucket = entities.bucket;
        if (
          entity.position[1] > bucket.position[1] + 40 &&
          entity.position[0] > bucket.position[0] - 20 &&
          entity.position[0] < bucket.position[0] + BUCKET_WIDTH
        ) {
          dispatch({ type: "CATCH", char: entity.char , id: key});
          entity.status = "caught"; // Start the animation!
        }

        if (entity.position[1] > height) {
          dispatch({ type: "MISSED", char: entity.char, id : key});
          delete entities[key];
        }
      }

      // 3. THE SHRINK & FADE ANIMATION
      if (entity.status === "caught") {
        entity.scale -= 0.1; // Shrink 10% every frame
        entity.opacity -= 0.1; // Fade 10% every frame
        entity.position[1] += 2; // Move slightly down into the bucket

        // Only delete once it's invisible/tiny
        if (entity.scale <= 0) {
          delete entities[key];
        }
      }

      // Cleanup if missed
      if (entity.position[1] > 1000) delete entities[key];
    }
  });

  return entities;
};

export const AlphabetRenderer = ({ position, char, scale, opacity }: any) => {
  return (
    <View
      style={[
        styles.letterContainer,
        {
          left: position[0],
          top: position[1],
          opacity: opacity, // Apply the fade
          transform: [{ scale: scale }], // Apply the shrink
        },
      ]}
    >
      <Text style={styles.letterText}>{char}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ADD8E6",
  },
  bucket: {
    width: BUCKET_WIDTH,
    height: 200,
    position: "absolute",
  },
  letterContainer: {
    position: "absolute",
    width: 50,
    height: 50,
    backgroundColor: "#FF6B6B",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFF",
    // Adding a small shadow makes it look like a "sticker"
    elevation: 5,
  },
  letterText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  scoreContainer: {
    position: "absolute",
    top: 50,
    alignSelf: "center",
    backgroundColor: "rgba(255,255,255,0.7)",
    padding: 10,
    borderRadius: 20,
  },
  scoreText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2C3E50",
  },
});
