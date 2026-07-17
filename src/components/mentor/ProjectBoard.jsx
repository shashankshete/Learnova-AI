import React from 'react';
import { Award, Code2, Clock, Sparkles } from 'lucide-react';

export const ProjectBoard = ({ projects, darkMode }) => {
  return (
    <div className={`p-6 rounded-2xl border transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-205' : 'bg-white border-slate-205 text-slate-850'}`}>
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-5 border-b pb-3.5 dark:border-slate-800/60 font-display">
        <Code2 className="w-5 h-5 text-violet-500 animate-pulse" />
        <h3 className="text-xs font-bold uppercase tracking-wider">Bespoke Portfolio Project Decks</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((proj, idx) => {
          // Color coding difficulty rating
          let diffColor = 'bg-violet-500/10 border-violet-500/20 text-violet-605 dark:text-violet-400';
          if (proj.difficulty.toLowerCase() === 'advanced') {
            diffColor = 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400';
          } else if (proj.difficulty.toLowerCase() === 'beginner') {
            diffColor = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400';
          }

          return (
            <div 
              key={idx}
              className={`p-4 rounded-xl border flex flex-col justify-between gap-4 transition-colors ${darkMode ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50 border-slate-202 shadow-sm'}`}
            >
              <div className="space-y-2">
                <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full border ${diffColor}`}>
                  {proj.difficulty} Level
                </span>

                <h4 className={`text-xs font-bold font-display leading-tight truncate ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                  {proj.title}
                </h4>

                <div className="space-y-1 pt-1">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 block leading-none">Skills Learned:</span>
                  <p className={`text-[10px] leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-650'}`}>
                    {proj.skills}
                  </p>
                </div>
              </div>

              {/* Stats Footer Details */}
              <div className="space-y-2.5 pt-3.5 border-t border-slate-200/50 dark:border-slate-800/60">
                <div className="flex items-center gap-1.5 text-[10px] text-slate-505 font-medium leading-none">
                  <Clock className="w-3.5 h-3.5 text-violet-400" />
                  <span>Est. Duration: {proj.time}</span>
                </div>
                
                <div className="flex items-center gap-1.5 text-[10px] text-slate-505 font-medium leading-none">
                  <Award className="w-3.5 h-3.5 text-amber-500 fill-amber-500/10" />
                  <span className="truncate">Recruiter Value: {proj.value}</span>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
