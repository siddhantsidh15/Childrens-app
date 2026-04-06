module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],
          alias: {
            "@components": "./src/components",
            "@screens": "./src/screens",
            "@context": "./src/context",
            "@types": "./src/types",
            "@assets": "./assets",
            "@utils": "./src/utils",
          },
        },
      ],
      "react-native-reanimated/plugin", // ⚠️ ALWAYS LAST
    ],
  };
};