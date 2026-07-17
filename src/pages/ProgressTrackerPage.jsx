import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Award, Flame, BookOpen, Clock, Lightbulb, Plus } from 'lucide-react';

export const ProgressTrackerPage = () => {
  const { user, isGoalSet, activeGoal, roadmap, chatMessages, darkMode } = useApp();
  const navigate = useNavigate();

  // Compute overall roadmap stats dynamically
  const hasHistory = isGoalSet && roadmap && roadmap.length > 0;
  
  const totalCompletedModules = hasHistory ? roadmap.filter(m => m.completed).length : 0;
  const totalModules = hasHistory ? roadmap.length : 0;
  const totalSubtasks = hasHistory ? roadmap.reduce((acc, m) => acc + m.subtasks.length, 0) : 0;
  const completedSubtasks = hasHistory ? roadmap.reduce((acc, m) => acc + m.subtasks.filter(s => s.completed).length, 0) : 0;
  const percentComplete = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  // Calculate dynamic weekly stats based on actual completion dates
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const weeklyStudyStatsData = React.useMemo(() => {
    const statsMap = {
      'Mon': { hours: 0, completedTasks: 0 },
      'Tue': { hours: 0, completedTasks: 0 },
      'Wed': { hours: 0, completedTasks: 0 },
      'Thu': { hours: 0, completedTasks: 0 },
      'Fri': { hours: 0, completedTasks: 0 },
      'Sat': { hours: 0, completedTasks: 0 },
      'Sun': { hours: 0, completedTasks: 0 }
    };

    if (hasHistory) {
      roadmap.forEach((mod) => {
        mod.subtasks.forEach((sub) => {
          if (sub.completed) {
            const date = sub.completedAt ? new Date(sub.completedAt) : new Date(activeGoal.creationDate || Date.now());
            const dayNum = date.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
            const dayName = dayNum === 0 ? 'Sun' : daysOfWeek[dayNum - 1];
            statsMap[dayName].completedTasks += 1;
            statsMap[dayName].hours += 1.5;
          }
        });
      });
    }

    return daysOfWeek.map(day => ({
      day,
      hours: Number(statsMap[day].hours.toFixed(1)),
      completedTasks: statsMap[day].completedTasks
    }));
  }, [hasHistory, roadmap, activeGoal.creationDate]);

  // Compute total hours dynamically
  const totalHours = weeklyStudyStatsData.reduce((acc, s) => acc + s.hours, 0);
  const streak = hasHistory ? user.streak : 0;
  const xp = (completedSubtasks * 20) + (totalCompletedModules * 100);

  // Compute dynamic achievements/badges list
  const computedBadges = React.useMemo(() => {
    const list = [];
    if (hasHistory) {
      // 1. Goal Setter
      list.push({
        id: 'goal-setter',
        icon: '🎯',
        name: 'Goal Setter',
        desc: `Initiated roadmap for ${activeGoal.topic || 'learning journey'}.`
      });

      // 2. First Milestone
      if (completedSubtasks > 0) {
        list.push({
          id: 'first-milestone',
          icon: '✨',
          name: 'First Milestone',
          desc: 'Completed your first subtask checklist item.'
        });
      }

      // 3. Curious Mind
      if (chatMessages && chatMessages.length > 0) {
        list.push({
          id: 'curious-mind',
          icon: '💬',
          name: 'Curious Mind',
          desc: 'Consulted the AI Mentor Companion for advice.'
        });
      }

      // 4. Streak Pioneer
      if (streak >= 1) {
        list.push({
          id: 'streak-pioneer',
          icon: '🔥',
          name: 'Streak Pioneer',
          desc: `Maintained a study streak for ${streak} days.`
        });
      }

      // 5. Halfway Mark
      if (percentComplete >= 50) {
        list.push({
          id: 'halfway-mark',
          icon: '🏃‍♂️',
          name: 'Halfway Mark',
          desc: 'Completed more than 50% of the milestone syllabus.'
        });
      }

      // 6. Module Champion
      if (totalCompletedModules > 0) {
        list.push({
          id: 'module-champion',
          icon: '🎓',
          name: 'Module Champion',
          desc: `Mastered ${totalCompletedModules} modules in this path.`
        });
      }
    }
    return list;
  }, [hasHistory, completedSubtasks, chatMessages, streak, percentComplete, totalCompletedModules, activeGoal.topic]);

  // SVG Chart Dimensions
  const chartHeight = 140;
  const chartWidth = 500;
  const maxHours = Math.max(...weeklyStudyStatsData.map(s => s.hours), 1);

  return (
    <div className="space-y-6">
      
      {/* Overview Stat Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Stat 1: Study hours */}
        <div className={`p-5 rounded-2xl border flex items-center gap-4 transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-205 text-slate-805'}`}>
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors ${darkMode ? 'bg-violet-650/15 border-violet-500/20 text-violet-405' : 'bg-violet-50 border-violet-200 text-violet-605'}`}>
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className={`text-2xl font-bold font-mono ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{totalHours.toFixed(1)} hrs</p>
            <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-450'} font-semibold`}>Total Study Sessions</p>
          </div>
        </div>

        {/* Stat 2: Active study streak */}
        <div className={`p-5 rounded-2xl border flex items-center gap-4 transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-205 text-slate-855'}`}>
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors ${darkMode ? 'bg-orange-655/15 border-orange-500/20 text-orange-405' : 'bg-orange-55 border-orange-200 text-orange-600'}`}>
            <Flame className="w-6 h-6 fill-orange-550/10" />
          </div>
          <div>
            <p className={`text-2xl font-bold font-mono ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{streak} Days</p>
            <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-450'} font-semibold`}>Active Study Streak</p>
          </div>
        </div>

        {/* Stat 3: Completed modules */}
        <div className={`p-5 rounded-2xl border flex items-center gap-4 transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-805' : 'bg-white border-slate-205 text-slate-855'}`}>
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors ${darkMode ? 'bg-emerald-655/15 border-emerald-500/20 text-emerald-505 dark:text-emerald-405' : 'bg-emerald-55 border-emerald-200 text-emerald-600'}`}>
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className={`text-2xl font-bold font-mono ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>{totalCompletedModules}/{totalModules}</p>
            <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-450'} font-semibold`}>Completed Modules</p>
          </div>
        </div>
      </div>

      {/* Grid: Charts & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Study Hours analytics (Bar Chart) / Empty State */}
        {!hasHistory ? (
          <div className={`border rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 min-h-[290px] lg:col-span-2 transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-202' : 'bg-white border-slate-205 text-slate-800'}`}>
            <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-colors shadow-sm ${darkMode ? 'bg-violet-650/10 border-violet-500/30 text-violet-405' : 'bg-violet-50 border-violet-200 text-violet-605'}`}>
              <Clock className="w-7 h-7" />
            </div>
            <div className="space-y-1.5 max-w-sm">
              <h3 className={`text-base font-extrabold uppercase tracking-wide ${darkMode ? 'text-slate-100' : 'text-slate-850'}`}>
                Study analytics not started
              </h3>
              <p className={`text-xs ${darkMode ? 'text-slate-450' : 'text-slate-500'} leading-relaxed font-semibold`}>
                Establish your custom study targets and check off roadmap modules to view weekly commitments charts and logs.
              </p>
            </div>
            <button
              onClick={() => navigate('/goal-setup')}
              className="px-5 py-3 rounded-xl bg-violet-605 hover:bg-violet-500 text-white font-extrabold text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-md shadow-violet-500/15 hover:shadow-violet-500/25 hover:scale-[1.01]"
            >
              <span>Create Your First Goal</span>
              <Plus className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className={`border rounded-2xl p-6 space-y-4 lg:col-span-2 transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-205 text-slate-800'}`}>
            <div>
              <h3 className={`text-sm font-bold ${darkMode ? 'text-slate-202' : 'text-slate-800'}`}>Study Session Analytics</h3>
              <p className={`text-xs ${darkMode ? 'text-slate-450' : 'text-slate-500'}`}>Hours spent learning over the past week.</p>
            </div>

            {/* SVG Bar Chart */}
            <div className="relative pt-4 w-full overflow-x-auto">
              <svg 
                className="w-full min-w-[400px] h-[190px]"
                viewBox={`0 0 ${chartWidth} 190`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Grid Lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((scale, i) => {
                  const yPos = 20 + (1 - scale) * chartHeight;
                  return (
                    <g key={i}>
                      <line 
                        x1="40" 
                        y1={yPos} 
                        x2="480" 
                        y2={yPos} 
                        stroke={darkMode ? '#1e293b' : '#e2e8f0'} 
                        strokeDasharray="4 4" 
                      />
                      <text 
                        x="10" 
                        y={yPos + 4} 
                        fill={darkMode ? '#64748b' : '#475569'} 
                        fontSize="10" 
                        fontFamily="monospace"
                        fontWeight="bold"
                      >
                        {(scale * maxHours).toFixed(1)}h
                      </text>
                    </g>
                  );
                })}

                {/* Bars */}
                {weeklyStudyStatsData.map((stat, idx) => {
                  const spacing = 60;
                  const barWidth = 32;
                  const xPos = 60 + idx * spacing;
                  const barHeight = (stat.hours / maxHours) * chartHeight;
                  const yPos = 20 + chartHeight - barHeight;

                  return (
                    <g key={idx} className="group">
                      {/* Hover Glow effect */}
                      <rect 
                        x={xPos} 
                        y={yPos} 
                        width={barWidth} 
                        height={barHeight} 
                        rx="6" 
                        fill="url(#barGradient)" 
                        className="transition-all duration-300 hover:opacity-90 cursor-pointer"
                      />
                      {/* Hours Text on top */}
                      {stat.hours > 0 && (
                        <text 
                          x={xPos + barWidth / 2} 
                          y={yPos - 6} 
                          fill={darkMode ? '#c084fc' : '#aa55fa'} 
                          fontSize="10" 
                          textAnchor="middle" 
                          fontFamily="monospace"
                          fontWeight="bold"
                        >
                          {stat.hours.toFixed(1)}h
                        </text>
                      )}
                      {/* Bottom Day Label */}
                      <text 
                        x={xPos + barWidth / 2} 
                        y={chartHeight + 40} 
                        fill={darkMode ? '#94a3b8' : '#475569'} 
                        fontSize="11" 
                        textAnchor="middle"
                        fontWeight="semibold"
                      >
                        {stat.day}
                      </text>
                    </g>
                  );
                })}

                {/* Definitions */}
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        )}

        {/* Achievements Badge Locker */}
        <div className={`border rounded-2xl p-6 flex flex-col space-y-4 transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-805 text-slate-202' : 'bg-white border-slate-205 text-slate-800'}`}>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Award className={`w-5 h-5 ${darkMode ? 'text-violet-400' : 'text-violet-605'}`} />
              <h3 className={`text-sm font-bold ${darkMode ? 'text-slate-202' : 'text-slate-850'}`}>Unlocked badges</h3>
            </div>
            <p className={`text-xs ${darkMode ? 'text-slate-450' : 'text-slate-500'}`}>Milestone trophies secured during study sessions.</p>
          </div>

          {/* Badges list */}
          <div className="space-y-3 flex-1 overflow-y-auto max-h-[220px] pr-2 flex flex-col justify-start">
            {computedBadges.length === 0 ? (
              <div className={`flex-1 flex flex-col items-center justify-center p-6 text-center border border-dashed rounded-xl ${darkMode ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-400'}`}>
                <Award className="w-8 h-8 opacity-40 mb-2" />
                <p className="text-xs font-bold leading-normal">No badges unlocked yet</p>
                <p className="text-[10px] leading-relaxed max-w-[150px] mx-auto mt-1">Start checking off tasks on your roadmap to obtain trophies.</p>
              </div>
            ) : (
              computedBadges.map((badge) => (
                <div 
                  key={badge.id}
                  className={`p-3 rounded-xl border flex items-center gap-3 transition-colors ${darkMode ? 'border-slate-855 bg-slate-950/40' : 'border-slate-150 bg-slate-50 shadow-sm'}`}
                >
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center text-lg select-none transition-colors ${darkMode ? 'bg-violet-650/15 border-violet-500/25' : 'bg-violet-55 border-violet-200'}`}>
                    {badge.icon}
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-bold ${darkMode ? 'text-slate-200' : 'text-slate-805'}`}>{badge.name}</p>
                    <p className={`text-[10px] truncate leading-snug ${darkMode ? 'text-slate-455' : 'text-slate-500'}`}>{badge.desc}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className={`pt-2 text-center border-t ${darkMode ? 'border-slate-800/80' : 'border-slate-150'}`}>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#a855f7]">
              XP Level Completed: {xp} pts
            </span>
          </div>
        </div>

      </div>

      {/* Recommended Tips banner */}
      <div className={`p-4 rounded-xl border flex items-start gap-3 transition-colors ${darkMode ? 'border-indigo-500/20 bg-indigo-505/5' : 'border-indigo-200 bg-indigo-50/50 shadow-sm'}`}>
        <Lightbulb className="w-5 h-5 text-indigo-505 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className={`text-xs font-bold ${darkMode ? 'text-slate-202' : 'text-indigo-950'}`}>Study Advice: Distributed Practice</p>
          <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Our study companion analyzes your habits. Your retention peaks when you study in blocks of 1.5 - 2.0 hours. You have a study streak of {streak} days, try to review at least one subtask today to secure it!
          </p>
        </div>
      </div>

    </div>
  );
};
