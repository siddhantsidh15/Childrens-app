import React from 'react';
import Svg, { Path, Rect } from 'react-native-svg';

interface LockProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
}

const LockIcon = ({ size = 100, color = "#4A4A4A", strokeWidth = 2.5 }: LockProps) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* The Shackle (Top part) */}
      <Path d="M7 10V7a5 5 0 0 1 10 0v3" />
      
      {/* The Main Body */}
      <Rect x="3" y="10" width="18" height="12" rx="2" ry="2" fill="#E5E7EB" />
      
      {/* The Keyhole */}
      <Path d="M12 14v3" strokeWidth={3} />
      <Path d="M12 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" fill={color} />
    </Svg>
  );
};

export default LockIcon;