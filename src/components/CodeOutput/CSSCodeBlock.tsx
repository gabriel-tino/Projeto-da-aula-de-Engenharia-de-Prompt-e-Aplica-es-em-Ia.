import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { useNeumorphism } from '../../context/NeumorphismContext';
import { getNeumorphicShadows, colorLuminance, getContrastColor } from '../../utils/colorUtils';

export const CSSCodeBlock: React.FC = () => {
  const { state } = useNeumorphism();
  const [copied, setCopied] = useState(false);
  const { darkShadow, lightShadow } = getNeumorphicShadows(state.color, state.intensity);
  const textColor = getContrastColor(state.color);

  const generateCSS = () => {
    const { distance, blur, shape, color, radius, curvature, useVariables, hoverEffect, activeEffect } = state;
    
    const d = useVariables ? 'var(--neu-dist)' : `${distance}px`;
    const b = useVariables ? 'var(--neu-blur)' : `${blur}px`;
    const ds = useVariables ? 'var(--neu-dark)' : darkShadow;
    const ls = useVariables ? 'var(--neu-light)' : lightShadow;
    const bg = useVariables ? 'var(--neu-bg)' : color;
    const r = useVariables ? 'var(--neu-radius)' : `${radius}px`;

    const getShadow = (dist: string, blr: string, shp: string) => {
      if (shp === 'pressed') {
        return `inset ${dist} ${dist} ${blr} ${ds}, inset -${dist} -${dist} ${blr} ${ls}`;
      }
      return `${dist} ${dist} ${blr} ${ds}, -${dist} -${dist} ${blr} ${ls}`;
    };

    const getBackground = (shp: string, cur: number, col: string) => {
      if (shp === 'concave') {
        return `linear-gradient(145deg, ${colorLuminance(col, -cur)}, ${colorLuminance(col, cur * 0.7)})`;
      }
      if (shp === 'convex') {
        return `linear-gradient(145deg, ${colorLuminance(col, cur * 0.7)}, ${colorLuminance(col, -cur)})`;
      }
      return col;
    };

    let css = '';
    
    if (useVariables) {
      css += `:root {\n  --neu-bg: ${color};\n  --neu-radius: ${radius}px;\n  --neu-dist: ${distance}px;\n  --neu-blur: ${blur}px;\n  --neu-dark: ${darkShadow};\n  --neu-light: ${lightShadow};\n}\n\n`;
    }

    css += `.neumorphic {\n  border-radius: ${r};\n  background: ${getBackground(shape, curvature, color)};\n  box-shadow: ${getShadow(d, b, shape)};\n  transition: all 0.3s ease;\n}`;

    if (hoverEffect) {
      const hd = useVariables ? 'calc(var(--neu-dist) * 1.5)' : `${distance * 1.5}px`;
      const hb = useVariables ? 'calc(var(--neu-blur) * 1.2)' : `${blur * 1.2}px`;
      css += `\n\n.neumorphic:hover {\n  box-shadow: ${getShadow(hd, hb, shape)};\n}`;
    }

    if (activeEffect) {
      css += `\n\n.neumorphic:active {\n  box-shadow: ${getShadow(d, b, 'pressed')};\n}`;
    }

    return css;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generateCSS());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-auto pt-6 border-t" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-bold uppercase tracking-widest" style={{ color: textColor, opacity: 0.4 }}>Generated CSS</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-xs font-medium transition-colors bg-black/5 hover:bg-black/10 px-3 py-1.5 rounded-lg"
          style={{ color: textColor }}
        >
          {copied ? (
            <>
              <Check size={14} className="text-green-600" />
              <span className="text-green-600">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy CSS</span>
            </>
          )}
        </button>
      </div>
      <div className="bg-black/10 rounded-xl p-4 font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre border border-white/10 shadow-inner" style={{ color: textColor }}>
        {generateCSS()}
      </div>
    </div>
  );
};
