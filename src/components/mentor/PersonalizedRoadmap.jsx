import React from 'react';
import { Clock, Calendar, CheckSquare, Sparkles, BookOpenCheck, ListChecks, Code, HelpCircle, RefreshCcw } from 'lucide-react';

export const PersonalizedRoadmap = ({ roadmap, toggleSubtask, activeGoal, darkMode }) => {
  return (
    <div className={`p-6 rounded-2xl border transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-205' : 'bg-white border-slate-205 text-slate-800'}`}>
      
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-4 mb-6 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <ListChecks className="w-5 h-5 text-violet-500" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Dynamic Weekly Syllabus Milestones</h3>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full border bg-violet-500/10 border-violet-500/20 text-violet-605 dark:text-violet-400">
          Adapts to {activeGoal.level} level
        </span>
      </div>

      {/* Timeline Tree */}
      <div className="space-y-6 relative pl-4 border-l border-slate-200 dark:border-slate-800 ml-3">
        {roadmap.map((week, idx) => {
          const isCompleted = week.completed;
          
          return (
            <div key={week.id} className="relative group/week">
              
              {/* Timeline Connector Dot */}
              <span className={`absolute -left-[25px] top-1 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${isCompleted ? 'bg-emerald-500 border-emerald-500 text-white scale-110' : (darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-300')}`}>
                {isCompleted && <span className="w-1.5 h-1.5 bg-white rounded-full" />}
              </span>

              {/* Title & metadata */}
              <div className="mb-3.5">
                <span className={`text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${isCompleted ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-violet-500/10 border-violet-500/20 text-violet-600 dark:text-violet-405'}`}>
                  Milestone {idx + 1}
                </span>
                
                <h4 className={`text-sm font-bold mt-2 font-display ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
                  {week.title}
                </h4>
                
                <p className={`text-xs ${darkMode ? 'text-slate-450' : 'text-slate-500'} mt-1 leading-relaxed`}>
                  {week.description}
                </p>
              </div>

              {/* Weekly Structured Dashboard Grid */}
              <div className={`p-4 rounded-xl border space-y-4 transition-colors mb-5 ${darkMode ? 'bg-slate-950/40 border-slate-850' : 'bg-slate-50 border-slate-202'}`}>
                
                {/* 1. Learning Objectives Checkboxes */}
                <div className="space-y-2">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 block">Weekly objectives checklist:</span>
                  <div className="space-y-2">
                    {week.subtasks.map((task, tIdx) => (
                      <div 
                        key={tIdx} 
                        onClick={() => toggleSubtask(week.id, task.title)}
                        className="flex items-start gap-2.5 cursor-pointer group/task select-none text-xs"
                      >
                        <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${task.completed ? 'bg-violet-650 border-violet-650 text-white' : (darkMode ? 'bg-slate-900 border-slate-800 hover:border-slate-600' : 'bg-white border-slate-300 hover:border-slate-400')}`}>
                          {task.completed && <span className="w-1 h-1 bg-white rounded-full" />}
                        </span>
                        <span className={`leading-relaxed transition-all ${task.completed ? 'line-through text-slate-500' : (darkMode ? 'text-slate-300' : 'text-slate-700')}`}>
                          {task.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Structured Deliverables (Mini Project, Quiz, Revision) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3.5 border-t border-slate-200/50 dark:border-slate-800/60">
                  
                  {/* Mini Project block */}
                  <div className={`p-3 rounded-lg border transition-colors ${darkMode ? 'bg-slate-950 border-slate-850/50' : 'bg-white border-slate-202/60 shadow-sm'}`}>
                    <div className="flex items-center gap-1.5 mb-1 text-violet-505 dark:text-violet-400">
                      <Code className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Mini Project</span>
                    </div>
                    <p className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      {week.miniProject || 'Custom coding challenges submission.'}
                    </p>
                  </div>

                  {/* Quiz & Revision block */}
                  <div className={`p-3 rounded-lg border transition-colors ${darkMode ? 'bg-slate-950 border-slate-850/50' : 'bg-white border-slate-202/60 shadow-sm'}`}>
                    <div className="flex items-center gap-3 justify-between mb-1">
                      <div className="flex items-center gap-1.5 text-amber-505 dark:text-amber-400">
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Assessment Challenge</span>
                      </div>
                      <div className="flex items-center gap-1 text-[9px] text-slate-500">
                        <RefreshCcw className="w-3 h-3 text-violet-400 animate-spin-slow" />
                        <span>Revision session active</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-snug">
                      Complete target challenge to unlock point scores multiplication.
                    </p>
                  </div>

                </div>

              </div>
              
            </div>
          );
        })}
      </div>

    </div>
  );
};
