import React from 'react';
import { Target, Award, AwardIcon, TrendingUp, ShieldAlert, Sparkles, BookOpenCheck, Calendar, Activity } from 'lucide-react';

export const ProfileDiagnosis = ({ profile, darkMode }) => {
  return (
    <div className={`p-6 rounded-2xl border transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-205' : 'bg-white border-slate-205 text-slate-800'}`}>
      
      {/* Diagnostics Header */}
      <div className="flex items-center gap-2 mb-5 border-b pb-3.5 border-slate-200/50 dark:border-slate-800/60">
        <Sparkles className="w-5 h-5 text-violet-500 animate-pulse" />
        <h3 className="text-xs font-bold uppercase tracking-wider">AI Learner Profile Diagnostics</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        
        {/* Left widget: Readiness score circle pointer */}
        <div className="flex flex-col items-center justify-center p-4 border rounded-xl relative overflow-hidden transition-colors dark:border-slate-800 dark:bg-slate-950/20">
          <span className="text-[9px] uppercase font-bold tracking-widest text-slate-450 mb-3 select-none">Career Readiness</span>
          
          <div className="relative w-24 h-24">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className={darkMode ? 'text-slate-950' : 'text-slate-100'}
                strokeWidth="3.2"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-violet-555 stroke-violet-500"
                strokeDasharray={`${profile.careerReadinessScore}, 100`}
                strokeWidth="3.2"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold font-mono">{profile.careerReadinessScore}%</span>
            </div>
          </div>
          <span className="text-[10px] text-slate-500 font-semibold mt-3">Target Ready Index</span>
        </div>

        {/* Center widget: confidence & metrics details */}
        <div className="space-y-4 md:col-span-2">
          
          <div className="grid grid-cols-2 gap-3.5">
            <div className={`p-3 rounded-xl border transition-colors ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 block leading-none mb-1 shadow-transparent">Est. Completion</span>
              <span className="text-sm font-bold font-mono text-violet-605 dark:text-violet-405">{profile.estWeeks} weeks ({profile.totalEstHours} hours)</span>
            </div>
            
            <div className={`p-3 rounded-xl border transition-colors ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-200'}`}>
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 block leading-none mb-1">Learning style</span>
              <span className="text-sm font-bold capitalize text-violet-605 dark:text-violet-405">{profile.recommendedPace}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-550 block">Target Subject</span>
              <p className={`text-xs font-bold leading-relaxed truncate ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{profile.goal}</p>
            </div>
            
            <div className="space-y-1">
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-550 block">Difficulty rating</span>
              <p className={`text-xs font-semibold leading-relaxed truncate ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{profile.difficultyRating}</p>
            </div>
          </div>

        </div>

      </div>

      {/* Strengths and weaknesses tags */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-5 border-t border-slate-200/50 dark:border-slate-800/60">
        
        {/* Strengths card */}
        <div className={`p-4 rounded-xl border transition-colors ${darkMode ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50 border-slate-150'}`}>
          <div className="flex items-center gap-1.5 mb-2.5">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Identified Strengths</h4>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {profile.strengths.map((str, idx) => (
              <span 
                key={idx} 
                className="px-2 py-0.5 rounded-full border text-[10px] font-bold bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400"
              >
                {str}
              </span>
            ))}
          </div>
        </div>

        {/* Weaknesses card */}
        <div className={`p-4 rounded-xl border transition-colors ${darkMode ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50 border-slate-150'}`}>
          <div className="flex items-center gap-1.5 mb-2.5">
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">Target Weak spots</h4>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {profile.weaknesses.map((weak, idx) => (
              <span 
                key={idx} 
                className="px-2 py-0.5 rounded-full border text-[10px] font-bold bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-455Name dark:text-rose-400"
              >
                {weak}
              </span>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
