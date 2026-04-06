import React from 'react';
import { getContrastColor } from '../../utils/colorUtils';
import { useNeumorphism } from '../../context/NeumorphismContext';

interface ColorPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ label, value, onChange }) => {
  const { state } = useNeumorphism();
  const textColor = getContrastColor(state.color);

  return (
    <div className="space-y-3">
      <label className="text-[9px] font-black uppercase tracking-[0.2em] block px-1" style={{ color: textColor, opacity: 0.4 }}>
        {label}
      </label>
      <div className="flex items-center gap-4">
        <div 
          className="w-12 h-12 rounded-2xl shadow-lg border-4 border-white/10 relative overflow-hidden cursor-pointer shrink-0 transition-transform active:scale-95"
          style={{ backgroundColor: value }}
        >
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
        </div>
        <div className="flex-1 relative">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-black/5 border-none rounded-xl px-4 py-2.5 text-xs font-mono font-bold focus:ring-2 focus:ring-gray-400/20 outline-none transition-all shadow-inner"
            style={{ color: textColor }}
            placeholder="#e0e0e0"
          />
        </div>
      </div>
    </div>
  );
};
