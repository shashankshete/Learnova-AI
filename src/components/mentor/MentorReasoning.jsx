import React from 'react';
import { HelpCircle, Layers, Hourglass, SkipForward, CheckCircle2 } from 'lucide-react';

export const MentorReasoning = ({ reasoning, darkMode }) => {
  return (
    <div className={`p-6 rounded-2xl border transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-205' : 'bg-white border-slate-205 text-slate-800'}`}>
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-5 border-b pb-3.5 dark:border-slate-800/65 font-display select-none">
        <HelpCircle className="w-5 h-5 text-violet-500" />
        <h3 className="text-xs font-bold uppercase tracking-wider">AI Coach Logic & Decisions</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* Why this map was chosen */}
        <div className={`p-4 rounded-xl border transition-all ${darkMode ? 'bg-slate-950/20 border-slate-850 hover:border-slate-800' : 'bg-slate-50 border-slate-202 hover:border-slate-300'}`}>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-650 dark:text-emerald-400">Curriculum Strategy</h4>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {reasoning.whyChosen}
          </p>
        </div>

        {/* Skipped sections */}
        <div className={`p-4 rounded-xl border transition-all ${darkMode ? 'bg-slate-950/20 border-slate-850 hover:border-slate-800' : 'bg-slate-50 border-slate-202 hover:border-slate-300'}`}>
          <div className="flex items-center gap-2 mb-2">
            <SkipForward className="w-4 h-4 text-amber-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-650 dark:text-amber-400">Omitted Content & Why</h4>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
            {reasoning.whySkipped}
          </p>
        </div>

        {/* Why this duration */}
        <div className={`p-4 rounded-xl border transition-all ${darkMode ? 'bg-slate-950/20 border-slate-850 hover:border-slate-800' : 'bg-slate-50 border-slate-202 hover:border-slate-300'}`}>
          <div className="flex items-center gap-2 mb-2">
            <Hourglass className="w-4 h-4 text-violet-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-violet-650 dark:text-violet-405">Time Commits Estimate</h4>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {reasoning.estExplanation}
          </p>
        </div>

        {/* Selected materials */}
        <div className={`p-4 rounded-xl border transition-all ${darkMode ? 'bg-slate-950/20 border-slate-850 hover:border-slate-800' : 'bg-slate-50 border-slate-202 hover:border-slate-300'}`}>
          <div className="flex items-center gap-2 mb-2">
            <Layers className="w-4 h-4 text-violet-500" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-violet-650 dark:text-violet-405">Recruiter Value Material Checks</h4>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            {reasoning.resourcesJustification}
          </p>
        </div>

      </div>

    </div>
  );
};
