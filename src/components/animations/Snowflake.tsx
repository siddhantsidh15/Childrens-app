import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const SnowflakeIcon = ({ size = 20, color = "#32e0ffff" }) => {
  return (
    <View>
      <Svg 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke={color} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <Path d="M12 2v2M12 20v2M20.66 7l-1.73 1M5.07 16l-1.73 1M20.66 17l-1.73-1M5.07 7l-1.73-1M2 12h2M20 12h2M12 12l3-5M12 12l3 5M12 12l-3-5M12 12l-3 5M12 12h6M12 12H6" />
      </Svg>
    </View>
  );
};

export default SnowflakeIcon;