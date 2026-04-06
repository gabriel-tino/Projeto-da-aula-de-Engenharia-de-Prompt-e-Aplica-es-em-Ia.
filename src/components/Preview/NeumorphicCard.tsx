import React from 'react';
import { motion } from 'motion/react';
import { useNeumorphism } from '../../context/NeumorphismContext';
import { getNeumorphicShadows, colorLuminance, getContrastColor } from '../../utils/colorUtils';

export const NeumorphicCard: React.FC = () => {
  const { state } = useNeumorphism();
  const { darkShadow, lightShadow } = getNeumorphicShadows(state.color, state.intensity);
  const textColor = getContrastColor(state.color);

  const getCardStyle = (isHover: boolean = false, isActive: boolean = false) => {
    const { distance, blur, shape, color, radius, curvature } = state;
    
    let currentDistance = distance;
    let currentBlur = blur;
    let currentShape = shape;

    if (isHover && state.hoverEffect) {
      currentDistance = distance * 1.5;
      currentBlur = blur * 1.2;
    }

    if (isActive && state.activeEffect) {
      currentShape = 'pressed';
    }

    let boxShadow = '';
    let background = color;

    if (currentShape === 'pressed') {
      boxShadow = `inset ${currentDistance}px ${currentDistance}px ${currentBlur}px ${darkShadow}, inset -${currentDistance}px -${currentDistance}px ${currentBlur}px ${lightShadow}`;
    } else {
      boxShadow = `${currentDistance}px ${currentDistance}px ${currentBlur}px ${darkShadow}, -${currentDistance}px -${currentDistance}px ${currentBlur}px ${lightShadow}`;
    }

    if (currentShape === 'concave') {
      background = `linear-gradient(145deg, ${colorLuminance(color, -curvature)}, ${colorLuminance(color, curvature * 0.7)})`;
    } else if (currentShape === 'convex') {
      background = `linear-gradient(145deg, ${colorLuminance(color, curvature * 0.7)}, ${colorLuminance(color, -curvature)})`;
    }

    return {
      width: `${state.size}px`,
      height: `${state.size}px`,
      borderRadius: `${radius}px`,
      background,
      boxShadow,
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    };
  };

  return (
    <div className="relative flex items-center justify-center">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={state.hoverEffect ? getCardStyle(true) : {}}
        whileTap={state.activeEffect ? getCardStyle(false, true) : {}}
        className="relative flex items-center justify-center cursor-pointer"
        style={getCardStyle()}
      >
        <span className="font-black text-4xl select-none tracking-tighter" style={{ color: textColor, opacity: 0.1 }}>
          League
        </span>
      </motion.div>
    </div>
  );
};
