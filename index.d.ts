import { ViewStyle } from "react-native";

export interface LoaderProps {
  size?: number;
  color?: string;
  darkMode?: boolean;
  style?: ViewStyle;
}

export const FirecrackerLoader: (props: LoaderProps) => JSX.Element;
export const LuxeGlowLoader: (props: LoaderProps) => JSX.Element;
export const PulseRingLoader: (props: LoaderProps) => JSX.Element;
export const LiquidDropLoader: (props: LoaderProps) => JSX.Element;
export const NeonFlickerLoader: (props: LoaderProps) => JSX.Element;
export const WaveDotsLoader: (props: LoaderProps) => JSX.Element;
export const AuroraFadeLoader: (props: LoaderProps) => JSX.Element;
export const BreatheCircleLoader: (props: LoaderProps) => JSX.Element;
export const DiamondShimmerLoader: (props: LoaderProps) => JSX.Element;
export const SparkleRotateLoader: (props: LoaderProps) => JSX.Element;

export {};
