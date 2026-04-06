import React from 'react';
import { useNeumorphism } from '../context/NeumorphismContext';
import { getNeumorphicShadows, getContrastColor } from '../utils/colorUtils';
import { loginWithGoogle } from '../lib/firebase';
import { LogIn, User as UserIcon, ArrowRight, LogOut } from 'lucide-react';
import { motion } from 'motion/react';

export const LandingPage: React.FC = () => {
  const { state, enterApp, logoutApp } = useNeumorphism();
  const { darkShadow, lightShadow } = getNeumorphicShadows(state.color, 0.15);
  const textColor = getContrastColor(state.color);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      enterApp();
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center justify-center p-8 transition-colors duration-500"
      style={{ backgroundColor: state.color }}
    >
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center space-y-12 max-w-2xl w-full"
      >
        {/* Site Name */}
        <div className="space-y-4">
          <h1 
            className="text-6xl md:text-8xl font-black tracking-tighter drop-shadow-sm"
            style={{ color: textColor }}
          >
            League of CSS
          </h1>
          <p 
            className="font-semibold text-sm md:text-base uppercase tracking-[0.5em] opacity-60"
            style={{ color: textColor }}
          >
            Soft-UI Design System
          </p>
        </div>

        {/* Buttons Container */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8">
          {/* Login/Continue Button */}
          {state.user ? (
            <button
              onClick={enterApp}
              className="group relative flex items-center gap-4 px-10 py-5 rounded-[30px] font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 active:scale-95"
              style={{
                backgroundColor: state.color,
                color: textColor,
                boxShadow: `12px 12px 24px ${darkShadow}, -12px -12px 24px ${lightShadow}`
              }}
            >
              {state.user.photoURL && (
                <img src={state.user.photoURL} alt="Profile" className="w-6 h-6 rounded-full border border-white/20" referrerPolicy="no-referrer" />
              )}
              Continue as {state.user.displayName?.split(' ')[0]}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          ) : (
            <button
              onClick={handleLogin}
              className="group relative flex items-center gap-4 px-10 py-5 rounded-[30px] font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 active:scale-95"
              style={{
                backgroundColor: state.color,
                color: textColor,
                boxShadow: `12px 12px 24px ${darkShadow}, -12px -12px 24px ${lightShadow}`
              }}
            >
              <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />
              Sign In with Google
            </button>
          )}

          {/* Guest Button */}
          <button
            onClick={enterApp}
            className="group relative flex items-center gap-4 px-10 py-5 rounded-[30px] font-black text-xs uppercase tracking-[0.2em] transition-all duration-300 active:scale-95"
            style={{
              backgroundColor: state.color,
              color: textColor,
              boxShadow: `inset 4px 4px 8px ${darkShadow}, inset -4px -4px 8px ${lightShadow}`
            }}
          >
            <UserIcon size={20} className="opacity-60" />
            Enter as Guest
            <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </button>
        </div>

        {state.user && (
          <div className="pt-4">
            <button 
              onClick={logoutApp}
              className="flex items-center gap-2 mx-auto text-[10px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity"
              style={{ color: textColor }}
            >
              <LogOut size={12} />
              Sign out of {state.user.email}
            </button>
          </div>
        )}

        {/* Footer Info */}
        <div className="pt-16 opacity-40 text-[10px] font-bold uppercase tracking-widest" style={{ color: textColor }}>
          Designed with Neumorphism Principles
        </div>
      </motion.div>
    </div>
  );
};
