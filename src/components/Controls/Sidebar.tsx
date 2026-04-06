import React, { useState } from 'react';
import { useNeumorphism, SavedDesign } from '../../context/NeumorphismContext';
import { Slider } from './Slider';
import { ColorPicker } from './ColorPicker';
import { CSSCodeBlock } from '../CodeOutput/CSSCodeBlock';
import { getNeumorphicShadows, getContrastRatio, getWCAGLevel, getContrastColor } from '../../utils/colorUtils';
import { Save, Trash2, FolderOpen } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { state, setState, saveDesign, deleteDesign, loadDesign } = useNeumorphism();
  const [designName, setDesignName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const updateState = (key: keyof typeof state, value: any) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const textColor = getContrastColor(state.color);
  const contrastRatio = getContrastRatio(state.color, textColor); 
  const wcagLevel = getWCAGLevel(contrastRatio);
  const { darkShadow, lightShadow } = getNeumorphicShadows(state.color, 0.1);

  const handleSave = async () => {
    if (!designName.trim()) return;
    setIsSaving(true);
    try {
      await saveDesign(designName);
      setDesignName('');
    } finally {
      setIsSaving(false);
    }
  };

  const shapes: Array<{ id: typeof state.shape; label: string }> = [
    { id: 'flat', label: 'Flat' },
    { id: 'concave', label: 'Concave' },
    { id: 'convex', label: 'Convex' },
    { id: 'pressed', label: 'Pressed' },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="space-y-7 overflow-y-auto pr-2 flex-1 pb-6 scrollbar-hide">
        {/* User Designs Section */}
        {state.user && (
          <div className="space-y-4 pb-6 border-b" style={{ borderColor: 'rgba(0,0,0,0.05)' }}>
            <label className="text-[9px] font-black uppercase tracking-[0.2em] block px-1" style={{ color: textColor, opacity: 0.4 }}>
              My Designs
            </label>
            
            <div className="flex gap-2">
              <input 
                type="text" 
                value={designName}
                onChange={(e) => setDesignName(e.target.value)}
                placeholder="Design Name..."
                className="flex-1 bg-black/5 border-none rounded-xl px-4 py-2 text-[10px] font-bold outline-none shadow-inner"
                style={{ color: textColor }}
              />
              <button 
                onClick={handleSave}
                disabled={isSaving || !designName.trim()}
                className="p-2 rounded-xl transition-all active:scale-95 disabled:opacity-30"
                style={{
                  backgroundColor: state.color,
                  boxShadow: `4px 4px 8px ${darkShadow}, -4px -4px 8px ${lightShadow}`,
                  color: textColor
                }}
              >
                <Save size={16} />
              </button>
            </div>

            {state.designs.length > 0 && (
              <div className="grid grid-cols-1 gap-2 max-h-40 overflow-y-auto pr-1 scrollbar-hide">
                {state.designs.map((design) => (
                  <div 
                    key={design.id}
                    className="group flex items-center justify-between p-2 rounded-xl bg-black/5 hover:bg-black/10 transition-colors"
                  >
                    <button 
                      onClick={() => loadDesign(design)}
                      className="flex-1 text-left text-[10px] font-bold truncate pr-2"
                      style={{ color: textColor }}
                    >
                      {design.name}
                    </button>
                    <button 
                      onClick={() => deleteDesign(design.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between px-1">
          <ColorPicker 
            label="Base Color" 
            value={state.color} 
            onChange={(val) => updateState('color', val)} 
          />
          <div className="text-right">
            <span className="text-[8px] font-black uppercase tracking-widest block mb-1" style={{ color: textColor, opacity: 0.4 }}>Contrast</span>
            <div className={`text-[10px] font-black px-2 py-1 rounded-lg shadow-inner ${
              wcagLevel === 'AAA' ? 'bg-green-500/20 text-green-500' : 
              wcagLevel === 'AA' ? 'bg-blue-500/20 text-blue-500' : 
              'bg-red-500/20 text-red-500'
            }`}>
              {contrastRatio.toFixed(2)} : 1 ({wcagLevel})
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <Slider 
            label="Size" 
            value={state.size} 
            min={50} 
            max={500} 
            unit="px"
            onChange={(val) => updateState('size', val)} 
          />

          <Slider 
            label="Radius" 
            value={state.radius} 
            min={0} 
            max={150} 
            unit="px"
            onChange={(val) => updateState('radius', val)} 
          />

          <Slider 
            label="Distance" 
            value={state.distance} 
            min={0} 
            max={50} 
            unit="px"
            onChange={(val) => updateState('distance', val)} 
          />

          <Slider 
            label="Intensity" 
            value={Math.round(state.intensity * 100)} 
            min={1} 
            max={30} 
            unit="%"
            onChange={(val) => updateState('intensity', val / 100)} 
          />

          <Slider 
            label="Blur" 
            value={state.blur} 
            min={0} 
            max={100} 
            unit="px"
            onChange={(val) => updateState('blur', val)} 
          />

          <Slider 
            label="Curvature" 
            value={Math.round(state.curvature * 100)} 
            min={0} 
            max={40} 
            unit="%"
            onChange={(val) => updateState('curvature', val / 100)} 
          />
        </div>

        <div className="space-y-4">
          <label className="text-[9px] font-black uppercase tracking-[0.2em] block px-1" style={{ color: textColor, opacity: 0.4 }}>
            Surface Shape
          </label>
          <div className="grid grid-cols-2 gap-3">
            {shapes.map((shape) => {
              const isActive = state.shape === shape.id;
              
              return (
                <button
                  key={shape.id}
                  onClick={() => updateState('shape', shape.id)}
                  className="py-3 px-4 rounded-2xl text-[10px] font-bold uppercase tracking-wider transition-all duration-200 active:scale-95"
                  style={{
                    backgroundColor: state.color,
                    color: isActive ? textColor : `${textColor}66`,
                    boxShadow: isActive 
                      ? `inset 4px 4px 8px ${darkShadow}, inset -4px -4px 8px ${lightShadow}`
                      : `6px 6px 12px ${darkShadow}, -6px -6px 12px ${lightShadow}`
                  }}
                >
                  {shape.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between px-1">
            <label className="text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: textColor, opacity: 0.4 }}>Interactions</label>
            <div className="flex gap-2">
              <button 
                onClick={() => updateState('hoverEffect', !state.hoverEffect)}
                className={`text-[8px] font-bold px-2 py-1 rounded-md transition-all ${state.hoverEffect ? 'bg-gray-800 text-white' : 'bg-black/5 text-gray-400'}`}
                style={state.hoverEffect ? {} : { color: textColor, opacity: 0.5 }}
              >
                HOVER
              </button>
              <button 
                onClick={() => updateState('activeEffect', !state.activeEffect)}
                className={`text-[8px] font-bold px-2 py-1 rounded-md transition-all ${state.activeEffect ? 'bg-gray-800 text-white' : 'bg-black/5 text-gray-400'}`}
                style={state.activeEffect ? {} : { color: textColor, opacity: 0.5 }}
              >
                ACTIVE
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between px-1">
            <label className="text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: textColor, opacity: 0.4 }}>Export Mode</label>
            <button 
              onClick={() => updateState('useVariables', !state.useVariables)}
              className={`text-[8px] font-bold px-3 py-1 rounded-md transition-all ${state.useVariables ? 'bg-blue-600 text-white' : 'bg-black/5 text-gray-400'}`}
              style={state.useVariables ? {} : { color: textColor, opacity: 0.5 }}
            >
              {state.useVariables ? 'VARIABLES' : 'FIXED VALUES'}
            </button>
          </div>
        </div>
      </div>
      
      <CSSCodeBlock />
    </div>
  );
};
