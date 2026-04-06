import React, { ReactNode, useEffect, useState } from "react";
/**
 * Global asset loading wrapper.
 *
 * Example usage:
 * <AssetLoader assets={[require('../assets/images/level-1.png'), require('../assets/audio/level-1.wav')]}>
 *   <MyScreen />
 * </AssetLoader>
 *
 * Or using the HOC:
 * export default withAssetLoader(MyScreen, {
 *   assets: [require('../assets/images/level-1.png')],
 *   message: 'Preparing level...'
 * });
 */
import { Asset } from "expo-asset";
import LoadingScreen from "./LoadingScreen";

type AssetLoaderProps = {
  assets?: Array<number>;
  loadAsync?: Array<() => Promise<any>>;
  message?: string;
  children: ReactNode;
};

const AssetLoader: React.FC<AssetLoaderProps> = ({
  assets = [],
  loadAsync = [] as Array<() => Promise<any>>,
  message = "Loading assets...",
  children,
}) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    const loadAssets = async () => {
      try {
        const assetPromises = assets.map((asset) =>
          Asset.fromModule(asset).downloadAsync()
        );
        const extraPromises = loadAsync.map((loader) => loader());
        await Promise.all([...assetPromises, ...extraPromises]);
      } catch (error) {
        console.warn("AssetLoader failed to preload assets:", error);
      } finally {
        if (active) {
          setReady(true);
        }
      }
    };

    loadAssets();
    return () => {
      active = false;
    };
  }, [assets, loadAsync]);

  if (!ready) {
    return <LoadingScreen message={message} />;
  }

  return <>{children}</>;
};

export default AssetLoader;

export const withAssetLoader = <P extends object>(
  Component: React.ComponentType<P>,
  options: Omit<AssetLoaderProps, "children">
) => {
  return (props: P) => (
    <AssetLoader
      assets={options.assets}
      loadAsync={options.loadAsync}
      message={options.message}
    >
      <Component {...props} />
    </AssetLoader>
  );
};
