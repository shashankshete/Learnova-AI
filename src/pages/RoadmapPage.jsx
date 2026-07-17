import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { EmptyState } from '../components/EmptyState';
import { 
  CheckCircle2, 
  Circle, 
  ExternalLink, 
  MessageSquare, 
  BookOpen, 
  FileText, 
  ArrowRight,
  TrendingUp,
  Compass,
  Clock,
  Code,
  Award
} from 'lucide-react';

export const RoadmapPage = () => {
  const { roadmap, activeGoal, isGoalSet, toggleSubtask, toggleModuleSelection, sendChatMessage, darkMode } = useApp();
  const [activeModuleId, setActiveModuleId] = useState(null);
  const navigate = useNavigate();

  // Update active module ID when roadmap loads
  React.useEffect(() => {
    if (roadmap && roadmap.length > 0 && !activeModuleId) {
      setActiveModuleId(roadmap[0].id);
    }
  }, [roadmap, activeModuleId]);

  const handleDiscussWithAI = (moduleTitle) => {
    sendChatMessage(`Can you summarize the core concepts of the module: "${moduleTitle}"?`);
    navigate('/chat');
  };

  if (!isGoalSet || !roadmap || roadmap.length === 0) {
    return (
      <EmptyState 
        title="No learning roadmap compiled yet"
        description="Choose your subject and target settings on the onboarding panel to formulate modular syllabus checklists."
        buttonText="Generate Personalized Roadmap"
        targetPath="/dashboard"
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border transition-colors ${darkMode ? 'bg-slate-900/60 border-slate-800 text-slate-100' : 'bg-white border-slate-205 text-slate-800 shadow-sm'}`}>
        <div>
          <h2 className="text-xl font-bold font-display">Custom Study Roadmap</h2>
          <p className={`text-xs mt-1 ${darkMode ? 'text-slate-450' : 'text-slate-500'}`}>Generated topic curriculum: <span className="text-violet-650 dark:text-violet-300 font-bold">{activeGoal.topic}</span> ({activeGoal.hoursPerWeek} hrs/week commitment).</p>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold self-start sm:self-auto uppercase tracking-wide transition-colors ${darkMode ? 'bg-violet-500/10 border-violet-500/20 text-violet-350' : 'bg-violet-50 border-violet-200 text-violet-605'}`}>
          <TrendingUp className="w-3.5 h-3.5" />
          <span>{activeGoal.level} Roadmap</span>
        </div>
      </div>

      {/* Main Roadmap Tree */}
      <div className={`relative border-l ml-4 pl-8 space-y-8 py-4 transition-colors ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
        {roadmap.map((module, index) => {
          const isActive = activeModuleId === module.id;
          const completedCount = module.subtasks.filter(s => s.completed).length;
          const totalCount = module.subtasks.length;
          const isModuleFinished = module.completed;

          return (
            <div key={module.id} className="relative group animate-fadeIn">
              {/* Timeline Connector Dot */}
              <div 
                onClick={() => setActiveModuleId(module.id)}
                className={`
                  absolute -left-[41px] top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all duration-300
                  ${isModuleFinished 
                    ? 'bg-violet-600 border-violet-500 text-white scale-110 shadow-md shadow-violet-500/20' 
                    : isActive 
                      ? (darkMode ? 'bg-slate-900 border-violet-400 text-violet-400 scale-105' : 'bg-white border-violet-500 text-violet-600 scale-105 shadow-sm') 
                      : (darkMode ? 'bg-slate-950 border-slate-800 text-slate-600 group-hover:border-slate-650' : 'bg-slate-50 border-slate-200 text-slate-400 group-hover:border-slate-400')}
                `}
              >
                {isModuleFinished ? (
                  <CheckCircle2 className="w-4 h-4 text-white fill-violet-700/50" />
                ) : (
                  <span className="text-[10px] font-bold">{index + 1}</span>
                )}
              </div>

              {/* Module Box Container */}
              <div className={`
                rounded-2xl border transition-all duration-350 p-5 sm:p-6
                ${isModuleFinished 
                  ? (darkMode ? 'border-slate-800/80 bg-slate-900/30 opacity-90' : 'border-slate-200 bg-slate-50/50 opacity-90') 
                  : isActive
                    ? (darkMode ? 'border-violet-500/30 bg-slate-900/60 shadow-lg shadow-violet-500/5' : 'border-violet-300 bg-violet-50/20 shadow-md shadow-violet-500/5')
                    : (darkMode ? 'border-slate-850 bg-slate-950/20 hover:border-slate-800 hover:bg-slate-900/20' : 'border-slate-200 bg-white hover:border-slate-250 shadow-sm')}
              `}>
                
                {/* Module Title Section */}
                <div 
                  className="flex justify-between items-start cursor-pointer select-none"
                  onClick={() => setActiveModuleId(isActive ? null : module.id)}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${darkMode ? 'text-violet-400' : 'text-violet-605'}`}>Module {index + 1}</span>
                      <span className="px-2 py-0.5 rounded bg-violet-500/10 border border-violet-500/20 text-violet-505 dark:text-violet-300 text-[9px] font-bold flex items-center gap-1 shrink-0">
                        <Clock className="w-2.5 h-2.5 text-violet-500" /> {module.estimatedHours || 12} hrs
                      </span>
                      {isModuleFinished && (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-505 dark:text-emerald-400 text-[9px] font-bold">
                          Finished
                        </span>
                      )}
                    </div>
                    <h3 className={`text-base sm:text-lg font-bold transition-colors ${darkMode ? 'text-slate-205 group-hover:text-slate-100' : 'text-slate-805 group-hover:text-slate-950'}`}>
                      {module.title}
                    </h3>
                  </div>

                  <span className={`text-xs font-semibold shrink-0 pl-2 ${darkMode ? 'text-slate-500' : 'text-slate-450'}`}>
                    {completedCount}/{totalCount} Tasks
                  </span>
                </div>

                {/* Expanded Details */}
                {isActive && (
                  <div className="mt-4 pt-4 border-t border-slate-800/30 dark:border-slate-800/60 space-y-5 animate-fadeIn">
                    <p className={`text-xs leading-relaxed font-sans ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {module.description}
                    </p>

                    {/* Learning Objectives list */}
                    {module.learningObjectives && module.learningObjectives.length > 0 && (
                      <div className={`space-y-1.5 p-3.5 rounded-xl border transition-colors ${darkMode ? 'bg-slate-950/45 border-slate-850/65' : 'bg-slate-50 border-slate-202'}`}>
                        <p className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${darkMode ? 'text-slate-455' : 'text-slate-500'}`}>
                          <Award className="w-3.5 h-3.5 text-violet-500" /> Key Learning Objectives
                        </p>
                        <ul className={`list-disc list-inside text-xs space-y-1 ${darkMode ? 'text-slate-350' : 'text-slate-600'}`}>
                          {module.learningObjectives.map((obj, oIdx) => (
                             <li key={oIdx}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Mini Project block details */}
                    {module.miniProject && (
                      <div className={`space-y-1.5 p-3.5 rounded-xl border transition-colors ${darkMode ? 'bg-slate-950/45 border-slate-850/65' : 'bg-slate-50 border-slate-202'}`}>
                        <p className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${darkMode ? 'text-slate-455' : 'text-slate-500'}`}>
                          <Code className="w-3.5 h-3.5 text-violet-550" /> Weekly Assignment Project
                        </p>
                        <p className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-850'}`}>
                          {module.miniProject}
                        </p>
                      </div>
                    )}

                    {/* Lesson Checklists */}
                    <div className="space-y-2">
                      <p className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-450' : 'text-slate-500'}`}>Milestone Checklist</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {module.subtasks.map((sub, sIdx) => (
                          <div
                            key={sIdx}
                            onClick={() => toggleSubtask(module.id, sub.title)}
                            className={`
                              p-3 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer select-none transition-all duration-200
                              ${sub.completed 
                                ? (darkMode ? 'border-violet-550/20 bg-violet-650/5 text-slate-455 line-through' : 'border-violet-200 bg-violet-50/45 text-slate-400 line-through') 
                                : (darkMode ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-900 text-slate-350 hover:text-slate-202' : 'border-slate-200 bg-slate-50 hover:bg-slate-100/50 text-slate-655 hover:text-slate-900')}
                            `}
                          >
                            <span className="truncate pr-2">{sub.title}</span>
                            <div className="shrink-0">
                              {sub.completed ? (
                                <CheckCircle2 className="w-4 h-4 text-violet-405 dark:text-violet-400 fill-violet-650/10" />
                              ) : (
                                <Circle className={`w-4 h-4 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`} />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Resources section */}
                    {module.resources && module.resources.length > 0 && (
                      <div className="space-y-2">
                        <p className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-455' : 'text-slate-500'}`}>Curated Study Materials</p>
                        <div className="flex flex-wrap gap-2">
                          {module.resources.map((res, rIdx) => {
                            const isVideo = res.type === 'video';
                            return (
                              <a
                                key={rIdx}
                                href={res.url}
                                target="_blank"
                                rel="noreferrer"
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${darkMode ? 'border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 hover:text-slate-100' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-905 shadow-sm'}`}
                              >
                                {isVideo ? (
                                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-rose-505" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
                                  </svg>
                                ) : <FileText className="w-3.5 h-3.5 text-indigo-505 dark:text-indigo-400" />}
                                <span>{res.title}</span>
                                <ExternalLink className={`w-2.5 h-2.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Footer Actions */}
                    <div className={`flex flex-col sm:flex-row gap-3 pt-3 border-t ${darkMode ? 'border-slate-800/40' : 'border-slate-200'}`}>
                      <button
                        onClick={() => toggleModuleSelection(module.id)}
                        className={`
                          flex-1 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5
                          ${isModuleFinished 
                            ? (darkMode ? 'border border-slate-800 hover:border-slate-700 bg-slate-900 text-slate-400 hover:text-slate-200' : 'border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-705 shadow-sm') 
                            : 'bg-violet-650 hover:bg-violet-605 text-white shadow-md shadow-violet-500/10'}
                        `}
                      >
                        <span>{isModuleFinished ? 'Mark Incomplete' : 'Complete Module'}</span>
                      </button>
                      
                      <button
                        onClick={() => handleDiscussWithAI(module.title)}
                        className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${darkMode ? 'border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-350 hover:text-slate-102' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 shadow-sm'}`}
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-violet-500" />
                        <span>Query Assistant Partner</span>
                      </button>
                    </div>

                  </div>
                )}

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
