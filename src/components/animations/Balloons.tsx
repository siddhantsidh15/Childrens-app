import React from 'react';
import Svg, { Path, Ellipse, Defs, RadialGradient, Stop, G } from 'react-native-svg';

interface BalloonProps {
  color?: string;
}

const BalloonSVG = ({ color = "#EF4444"}: BalloonProps) => {
  return (
    <Svg width="60" height="90" viewBox="0 0 60 90">
      <Defs>
        {/* This creates that "glossy" highlight effect seen in the image */}
        <RadialGradient id="gloss" cx="30%" cy="30%" rx="40%" ry="40%">
          <Stop offset="0%" stopColor="white" stopOpacity="0.4" />
          <Stop offset="100%" stopColor="white" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* 1. The Curly String */}
      <Path 
        d="M30 60c0 10 5 15 0 20s-10 0-5 5 10 5 5 5" 
        stroke="#333" 
        strokeWidth="1.5" 
        fill="none" 
      />

      {/* 2. The Main Balloon Body */}
      <Path
        d="M30 0C13.4 0 0 13.4 0 30C0 46.6 13.4 60 30 60C46.6 60 60 46.6 60 30C60 13.4 46.6 0 30 0Z"
        fill={color}
      />

      {/* 3. Polka Dots */}
      <G fill="white" opacity="0.3">
        <Ellipse cx="15" cy="20" rx="2" ry="2" />
        <Ellipse cx="45" cy="25" rx="3" ry="3" />
        <Ellipse cx="25" cy="40" rx="2.5" ry="2.5" />
        <Ellipse cx="40" cy="45" rx="2" ry="2" />
        <Ellipse cx="12" cy="45" rx="1.5" ry="1.5" />
      </G>

      {/* 4. The "Gloss" Overlay */}
      <Ellipse cx="22" cy="18" rx="12" ry="10" fill="url(#gloss)" />

      {/* 5. The Little Knot at the bottom */}
      <Path d="M28 60l-4 4h8l-4-4z" fill="#D32F2F" opacity={0.5} />
    </Svg>
  );
};

export default BalloonSVG;