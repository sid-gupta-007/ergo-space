import React from 'react';
import { MonitorCheck, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-8 px-4 sm:px-8 z-50">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        {/* Brand Logo - Cyberpunk Neon Style */}
        <div className="flex items-center gap-3 sm:gap-4 group select-none">
          <div className="relative flex items-center justify-center">
             <div className="absolute inset-0 bg-violet-500 rounded-full blur-md opacity-50 group-hover:opacity-80 transition-opacity duration-500"></div>
             <MonitorCheck className="w-8 h-8 sm:w-10 sm:h-10 text-white relative z-10 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]" />
          </div>
          <span className="text-3xl sm:text-4xl font-black tracking-tighter text-white drop-shadow-[0_0_20px_rgba(124,58,237,0.5)] group-hover:drop-shadow-[0_0_20px_rgba(139,92,246,0.6)] transition-all duration-300">
            ErgoSpace
          </span>
        </div>
      </div>
    </header>
  );
};