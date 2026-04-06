import React from 'react';
import { getContrastColor } from '../../utils/colorUtils';
import { useNeumorphism } from '../../context/NeumorphismContext';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  unit?: string;
}

export const Slider: React.FC<SliderProps> = ({ label, value, min, max, onChange, unit = '' }) => {
  const { state } = useNeumorphism();
  const textColor = getContrastColor(state.color);

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center px-1">
        <label className="text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: textColor, opacity: 0.4 }}>
          {label}
        </label>
        <span className="text-[10px] font-mono font-bold" style={{ color: textColor, opacity: 0.6 }}>
          {value}{unit}
        </span>
      </div>
      <div className="relative h-4 flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 bg-black/5 rounded-full appearance-none cursor-pointer accent-gray-700 shadow-inner"
        />
      </div>
    </div>
  );
};
