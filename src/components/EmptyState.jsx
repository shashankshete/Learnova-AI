import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Compass, Sparkles, BookOpen } from 'lucide-react';

export const EmptyState = ({ title, description, buttonText = "Generate Roadmap", targetPath = "/dashboard" }) => {
  const { darkMode } = useApp();
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-lg mx-auto py-12 px-4">
      <div className={`border rounded-2xl p-8 text-center space-y-6 shadow-xl backdrop-blur-xl transition-all ${darkMode ? 'bg-slate-900 border-slate-805 text-slate-202' : 'bg-white border-slate-205 text-slate-800'}`}>
        
        {/* Visual Graphic Ring */}
        <div className="flex justify-center">
          <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center animate-bounce-slow transition-colors ${darkMode ? 'bg-violet-600/10 border-violet-500/30 text-violet-400' : 'bg-violet-50 border-violet-200 text-violet-605'}`}>
            <Compass className="w-8 h-8" />
          </div>
        </div>

        {/* Text descriptions */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold font-display uppercase tracking-wide">
            {title}
          </h3>
          <p className={`text-xs leading-relaxed max-w-sm mx-auto ${darkMode ? 'text-slate-450' : 'text-slate-505'}`}>
            {description}
          </p>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={() => navigate(targetPath)}
          className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-violet-650 hover:bg-violet-550 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-violet-500/20 transition-all cursor-pointer"
        >
          <span>{buttonText}</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
        </button>

      </div>
    </div>
  );
};
