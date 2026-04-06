import React, { useEffect, useState } from 'react';
import { useNeumorphism } from '../../context/NeumorphismContext';
import { getNeumorphicShadows, getContrastColor } from '../../utils/colorUtils';
import { loginWithGoogle, logout, getConfigValue } from '../../lib/firebase';
import { LogIn, LogOut, User as UserIcon, ArrowRight } from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
  sidebar: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, sidebar }) => {
  const { state, logoutApp } = useNeumorphism();
  const [welcomeMsg, setWelcomeMsg] = useState('Soft-UI Design System');

  const { darkShadow, lightShadow } = getNeumorphicShadows(state.color, 0.15);
  const textColor = getContrastColor(state.color);

  useEffect(() => {
    const msg = getConfigValue('welcome_message');
    if (msg) setWelcomeMsg(msg);
  }, []);

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 transition-colors duration-300"
      style={{ 
        backgroundColor: state.color,
        color: textColor
      }}
    >
      <div className="w-full max-w-6xl flex flex-col gap-8">
        <header className="flex flex-col lg:flex-row items-center justify-between gap-6 px-4">
          <div className="text-center lg:text-left space-y-2">
            <h1 className="text-4xl font-black tracking-tighter drop-shadow-sm" style={{ color: textColor }}>League of CSS</h1>
            <p className="font-semibold text-xs uppercase tracking-[0.3em]" style={{ opacity: 0.6 }}>{welcomeMsg}</p>
          </div>

          <div className="flex items-center gap-4">
            {state.user ? (
              <div className="flex items-center gap-4 p-2 pl-4 rounded-full bg-black/5 shadow-inner">
                <div className="text-right hidden sm:block">
                  <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: textColor }}>{state.user.displayName}</p>
                  <p className="text-[8px] font-bold opacity-50" style={{ color: textColor }}>{state.user.email}</p>
                </div>
                {state.user.photoURL ? (
                  <img src={state.user.photoURL} alt="Profile" className="w-8 h-8 rounded-full border-2 border-white/20" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center">
                    <UserIcon size={16} className="text-white" />
                  </div>
                )}
                <button 
                  onClick={() => logoutApp()}
                  className="p-2 hover:bg-red-500/10 rounded-full transition-colors group"
                  title="Logout"
                >
                  <LogOut size={16} className="group-hover:text-red-500 transition-colors" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => logoutApp()}
                  className="p-2 hover:bg-gray-500/10 rounded-full transition-colors group"
                  title="Back to Landing"
                >
                  <ArrowRight size={16} className="rotate-180 opacity-60 group-hover:opacity-100 transition-all" />
                </button>
                <button 
                  onClick={() => loginWithGoogle()}
                  className="flex items-center gap-3 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest transition-all active:scale-95"
                  style={{
                    backgroundColor: state.color,
                    boxShadow: `8px 8px 16px ${darkShadow}, -8px -8px 16px ${lightShadow}`
                  }}
                >
                  <LogIn size={16} />
                  Sign In
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="flex flex-col md:flex-row items-stretch justify-center gap-8 lg:gap-16">
          {/* Main Preview Area */}
          <main className="flex-1 flex items-center justify-center min-h-[350px] md:min-h-[500px] relative">
            {children}
          </main>

          {/* Configuration Panel - Authentic Neumorphic Style */}
          <aside 
            className="w-full md:w-[340px] lg:w-[380px] p-8 rounded-[40px] flex flex-col transition-all duration-300"
            style={{ 
              backgroundColor: state.color,
              boxShadow: `20px 20px 60px ${darkShadow}, -20px -20px 60px ${lightShadow}`,
              color: textColor
            }}
          >
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] border-b pb-4 mb-6" style={{ borderColor: 'rgba(0,0,0,0.05)', opacity: 0.5 }}>
              Control Panel
            </h2>
            <div className="flex-1">
              {sidebar}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
