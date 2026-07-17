import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  BookOpen, 
  Plus, 
  Search, 
  Calendar, 
  Clock, 
  Layers, 
  Trash2, 
  CheckCircle, 
  Play, 
  Pause,
  AlertTriangle,
  Sparkles
} from 'lucide-react';

export const LearningGoalsPage = () => {
  const { 
    learningGoals, 
    activeGoal, 
    switchActiveGoal, 
    updateGoalStatus, 
    deleteGoal, 
    darkMode 
  } = useApp();

  const navigate = useNavigate();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Confirmation dialog state
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  // Compute status counts
  const countAll = learningGoals.length;
  const countActive = learningGoals.filter(g => g.status === 'Active').length;
  const countPaused = learningGoals.filter(g => g.status === 'Paused').length;
  const countCompleted = learningGoals.filter(g => g.status === 'Completed').length;
  const countPlanned = learningGoals.filter(g => g.status === 'Planned').length;

  // Filtered goals
  const filteredGoals = learningGoals.filter(goal => {
    const matchesSearch = goal.topic?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          goal.title?.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (statusFilter === 'all') return matchesSearch;
    return matchesSearch && goal.status?.toLowerCase() === statusFilter.toLowerCase();
  });

  const handleDeleteClick = (goalId) => {
    setConfirmDeleteId(goalId);
  };

  const handleConfirmDelete = () => {
    if (confirmDeleteId) {
      deleteGoal(confirmDeleteId);
      setConfirmDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-violet-500" />
            <h1 className={`text-xl sm:text-2xl font-black font-display uppercase tracking-tight ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
              My Learning Goals
            </h1>
          </div>
          <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'} font-semibold mt-0.5`}>
            Track, switch, and manage your dynamic study milestones and syllabus profiles.
          </p>
        </div>

        <button
          onClick={() => navigate('/goal-setup')}
          className="px-4 py-2.5 rounded-xl bg-violet-605 hover:bg-violet-500 text-white font-bold text-xs sm:text-sm transition-all focus:scale-[0.99] flex items-center gap-1.5 cursor-pointer shadow-md shadow-violet-500/10 hover:shadow-violet-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>New Target Goal</span>
        </button>
      </div>

      {/* Main goals space placeholder check */}
      {learningGoals.length === 0 ? (
        <div className={`p-8 sm:p-12 text-center rounded-3xl border transition-colors max-w-lg mx-auto w-full ${darkMode ? 'bg-slate-900 border-slate-805 text-slate-300' : 'bg-white border-slate-205 text-slate-800'}`}>
          <div className="mx-auto w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-violet-550" />
          </div>
          <h2 className="text-base font-extrabold uppercase tracking-wide">No goals created yet</h2>
          <p className={`text-xs mt-2 ${darkMode ? 'text-slate-505' : 'text-slate-500'} leading-relaxed mb-6`}>
            Learnova AI generates tailored roadmap structures, estimated hour milestones, resources, and chat coaches matching your target subject. Let's create your first goal!
          </p>
          <button
            onClick={() => navigate('/goal-setup')}
            className="px-5 py-3 rounded-xl bg-violet-605 hover:bg-violet-500 text-white font-bold text-xs transition-all cursor-pointer"
          >
            Create Your First Roadmap
          </button>
        </div>
      ) : (
        <>
          {/* Controls Bar: Filters & Search */}
          <div className={`p-4 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors ${darkMode ? 'bg-slate-900 border-slate-805' : 'bg-white border-slate-205 shadow-xs'}`}>
            
            {/* Search Input */}
            <div className="relative max-w-xs w-full">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search learning goals..."
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-xs outline-none transition-all ${darkMode ? 'bg-slate-950 border-slate-850 hover:border-slate-750 focus:border-violet-500 text-slate-200 placeholder-slate-600' : 'bg-slate-50 border-slate-200 hover:border-slate-350 focus:border-violet-400 text-slate-800 placeholder-slate-400'}`}
              />
            </div>

            {/* Status Filter Badges */}
            <div className="flex flex-wrap gap-1.5 items-center">
              {[
                { id: 'all', count: countAll, label: 'All' },
                { id: 'active', count: countActive, label: 'Active', dotColor: 'bg-emerald-500' },
                { id: 'paused', count: countPaused, label: 'Paused', dotColor: 'bg-amber-500' },
                { id: 'completed', count: countCompleted, label: 'Completed', dotColor: 'bg-indigo-500' },
                { id: 'planned', count: countPlanned, label: 'Planned', dotColor: 'bg-blue-400' }
              ].map(opt => {
                const isActive = statusFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setStatusFilter(opt.id)}
                    className={`
                      px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 hover:scale-[1.01]
                      ${isActive
                        ? (darkMode ? 'border-violet-500 bg-violet-605/15 text-violet-300' : 'border-violet-300 bg-violet-50 text-violet-750 shadow-sm')
                        : (darkMode ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-950 text-slate-400' : 'border-slate-202 bg-white hover:bg-slate-100 text-slate-650')}
                    `}
                  >
                    {opt.dotColor && <span className={`w-1.5 h-1.5 rounded-full ${opt.dotColor}`} />}
                    <span>{opt.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${isActive ? (darkMode ? 'bg-violet-500/25 text-violet-200' : 'bg-violet-200/50 text-violet-800') : (darkMode ? 'bg-slate-850 text-slate-500' : 'bg-slate-100 text-slate-500')}`}>
                      {opt.count}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>

          {/* Goals Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredGoals.map(goal => {
              const isActiveObj = goal.status === 'Active';
              const createdDateStr = goal.creationDate || '2026-07-17';
              const targetDateStr = goal.targetDate || '2026-09-30';
              const progressPct = goal.progress || 0;

              return (
                <div
                  key={goal.id}
                  className={`
                    border rounded-2xl p-5 md:p-6 transition-all duration-200 flex flex-col justify-between relative shadow-sm hover:shadow-md
                    ${isActiveObj
                      ? (darkMode ? 'border-violet-550 bg-gradient-to-b from-slate-900 via-slate-900 to-violet-955/5' : 'border-violet-300 bg-gradient-to-b from-white to-violet-50/5')
                      : (darkMode ? 'border-slate-805 bg-slate-990 hover:bg-slate-900/60' : 'border-slate-200 bg-white hover:bg-slate-50/50')}
                  `}
                >
                  {/* Active highlight label */}
                  {isActiveObj && (
                    <span className="absolute -top-2.5 right-6 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[9px] uppercase tracking-wider select-none animate-pulse">
                      Active Goal
                    </span>
                  )}

                  {/* Top Details */}
                  <div className="space-y-4">
                    
                    {/* Title and Badge */}
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className={`text-base font-extrabold tracking-tight ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
                          {goal.topic}
                        </h3>
                        <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-450'} line-clamp-2 leading-relaxed mt-1 font-medium`}>
                          {goal.description}
                        </p>
                      </div>

                      {/* Status dot badge */}
                      <span className={`
                        px-2 py-1 rounded-lg border text-[9px] font-extrabold uppercase tracking-wider inline-flex items-center gap-1 shrink-0
                        ${goal.status === 'Active' ? (darkMode ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400' : 'bg-emerald-50 border-emerald-200 text-emerald-600') : ''}
                        ${goal.status === 'Paused' ? (darkMode ? 'bg-amber-500/10 border-amber-500/25 text-amber-400' : 'bg-amber-50 border-amber-200 text-amber-600') : ''}
                        ${goal.status === 'Completed' ? (darkMode ? 'bg-indigo-500/10 border-indigo-500/25 text-indigo-400' : 'bg-indigo-50 border-indigo-200 text-indigo-650') : ''}
                        ${goal.status === 'Planned' ? (darkMode ? 'bg-blue-500/10 border-blue-500/25 text-blue-400' : 'bg-blue-50 border-blue-200 text-blue-600') : ''}
                      `}>
                        <span className={`w-1.5 h-1.5 rounded-full
                          ${goal.status === 'Active' ? 'bg-emerald-500 animate-pulse' : ''}
                          ${goal.status === 'Paused' ? 'bg-amber-500' : ''}
                          ${goal.status === 'Completed' ? 'bg-indigo-500' : ''}
                          ${goal.status === 'Planned' ? 'bg-blue-400' : ''}
                        `} />
                        <span>{goal.status}</span>
                      </span>
                    </div>

                    {/* Metadata indicators */}
                    <div className="grid grid-cols-2 gap-x-2 gap-y-2 pt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-450 border-t border-dashed border-slate-800/40">
                      
                      <div className="flex items-center gap-1.5 truncate">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>Created: {createdDateStr}</span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 truncate">
                        <Calendar className="w-3.5 h-3.5 text-violet-405 shrink-0" />
                        <span>Target: {targetDateStr}</span>
                      </div>

                      <div className="flex items-center gap-1.5 truncate">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>Workload: {goal.hoursPerWeek}h/week</span>
                      </div>

                      <div className="flex items-center gap-1.5 truncate">
                        <Layers className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="capitalize">Level: {goal.level}</span>
                      </div>

                    </div>

                    {/* Progress tracking */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-505 dark:text-slate-455">
                        <span>Milestone Progress</span>
                        <span>{progressPct}%</span>
                      </div>
                      <div className={`w-full h-2 rounded-full overflow-hidden border transition-colors ${darkMode ? 'bg-slate-950 border-slate-850' : 'bg-slate-100 border-slate-205'}`}>
                        <div 
                          className="bg-gradient-to-r from-violet-500 to-indigo-500 h-full rounded-full transition-all duration-300"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                  </div>

                  {/* Actions footer */}
                  <div className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-800/40">
                    
                    {/* Status update selector icons */}
                    <div className="flex items-center gap-1">
                      {goal.status !== 'Active' ? (
                        <button
                          onClick={() => switchActiveGoal(goal.id)}
                          className={`p-2 rounded-lg border transition-all cursor-pointer hover:scale-[1.03] ${darkMode ? 'border-slate-850 bg-slate-950 hover:bg-slate-800 text-emerald-400 hover:text-emerald-350' : 'border-slate-200 bg-white hover:bg-slate-100 text-emerald-600'}`}
                          title="Resume and set Active"
                        >
                          <Play className="w-4.5 h-4.5 fill-current" />
                        </button>
                      ) : (
                        <button
                          onClick={() => updateGoalStatus(goal.id, 'Paused')}
                          className={`p-2 rounded-lg border transition-all cursor-pointer hover:scale-[1.03] ${darkMode ? 'border-slate-850 bg-slate-950 hover:bg-slate-800 text-amber-400 hover:text-amber-350' : 'border-slate-200 bg-white hover:bg-slate-105 text-amber-600'}`}
                          title="Pause Goal"
                        >
                          <Pause className="w-4.5 h-4.5 fill-current" />
                        </button>
                      )}

                      {goal.status !== 'Completed' && (
                        <button
                          onClick={() => updateGoalStatus(goal.id, 'Completed')}
                          className={`p-2 rounded-lg border transition-all cursor-pointer hover:scale-[1.03] ${darkMode ? 'border-slate-850 bg-slate-950 hover:bg-slate-800 text-indigo-400' : 'border-slate-200 bg-white hover:bg-slate-105 text-indigo-650'}`}
                          title="Mark Goal as Completed"
                        >
                          <CheckCircle className="w-4.5 h-4.5" />
                        </button>
                      )}
                    </div>

                    {/* Delete button */}
                    <button
                      onClick={() => handleDeleteClick(goal.id)}
                      className={`p-2 rounded-lg border transition-all cursor-pointer hover:scale-[1.03] ${darkMode ? 'border-slate-850 hover:border-rose-500/20 bg-slate-950 hover:bg-rose-500/10 text-rose-400 hover:text-rose-350' : 'border-slate-200 bg-white hover:bg-rose-50 text-rose-600 hover:text-rose-700'}`}
                      title="Archive or Delete Goal"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>

                  </div>

                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Nice Custom Confirmation Dialog Box */}
      {confirmDeleteId && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className={`p-6 rounded-2xl border max-w-sm w-full transition-colors shadow-2xl ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-205 text-slate-800'}`}>
            <div className="flex items-center gap-3 text-rose-555">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="text-sm font-extrabold uppercase tracking-wider">Confirm Delete</h3>
            </div>
            
            <p className={`text-xs mt-3 ${darkMode ? 'text-slate-400' : 'text-slate-650'} leading-relaxed mb-6 font-medium`}>
              Are you sure you want to delete this learning goal? This action will permanently erase the customized roadmap weekly timeline, milestones checked state, and AI mentor conversations logs. This cannot be undone.
            </p>

            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className={`px-4 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${darkMode ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-800 text-slate-300' : 'border-slate-202 bg-white hover:bg-slate-100 text-slate-655'}`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs transition-all cursor-pointer shadow-md"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
