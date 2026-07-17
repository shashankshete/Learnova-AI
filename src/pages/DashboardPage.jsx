import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { aiService } from '../services/aiService';
import { 
  Trophy, 
  Map, 
  MessageSquare, 
  Flame, 
  Activity, 
  BookOpen, 
  ArrowRight,
  Sparkles,
  CheckCircle,
  HelpCircle,
  HelpCircleIcon,
  Compass,
  Calendar,
  Layers,
  Clock
} from 'lucide-react';

export const DashboardPage = () => {
  const { user, setUser, activeGoal, saveGoal, roadmap, setRoadmap, isGoalSet, setIsGoalSet, toggleSubtask, darkMode } = useApp();

  // Onboarding Form States
  const [topic, setTopic] = useState('');
  const [targetDate, setTargetDate] = useState('2026-09-30');
  const [level, setLevel] = useState('none');
  const [hours, setHours] = useState(15);
  
  // Loading animations
  const [loading, setLoading] = useState(false);
  const [loaderStep, setLoaderStep] = useState(0);

  // Compute overall roadmap stats
  const totalSubtasks = roadmap?.reduce((acc, mod) => acc + mod.subtasks.length, 0) || 0;
  const completedSubtasks = roadmap?.reduce((acc, mod) => acc + mod.subtasks.filter(s => s.completed).length, 0) || 0;
  const percentComplete = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  // Active module
  const activeModule = roadmap && roadmap.length > 0
    ? (roadmap.find(mod => !mod.completed) || roadmap[roadmap.length - 1])
    : null;

  const dailyChallenges = [
    { id: 'dc1', title: 'Complete at least 1 practice task', points: '+30 pts', done: completedSubtasks > 0 },
    { id: 'dc2', title: 'Query AI chat for concept definitions', points: '+15 pts', done: false },
    { id: 'dc3', title: 'Review resources in active roadmap milestone', points: '+20 pts', done: false }
  ];

  const handleOnboardingSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setLoaderStep(1);

    // Progressive loader mock ticks
    const t1 = setTimeout(() => setLoaderStep(2), 600);
    const t2 = setTimeout(() => setLoaderStep(3), 1200);
    const t3 = setTimeout(() => setLoaderStep(4), 1800);

    try {
      const answers = {
        q_prog: level,
        q_hours: hours.toString(),
        q_career: 'job'
      };
      
      const result = await aiService.generateLearnerProfileAndRoadmap(topic, answers);
      
      // Override active goals
      saveGoal({
        topic: result.learnerProfile.goal,
        level: result.learnerProfile.currentLevel,
        hoursPerWeek: hours,
        targetDate: targetDate || result.learnerProfile.targetDateStr
      }, result.roadmap);
      
      // Update roadmap and user status
      setRoadmap(result.roadmap);
      setUser(prev => ({
        ...prev,
        points: 50, // startup points
        streak: 1 // startup streak
      }));

      // Unlock application tabs
      setIsGoalSet(true);
    } catch (err) {
      console.error(err);
    } finally {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      setLoading(false);
    }
  };

  // 1. CONDITIONAL ONBOARDING SCREEN VIEW
  if (!isGoalSet) {
    return (
      <div className="relative max-w-2xl mx-auto py-8 px-4 font-sans">
        
        <div className={`border rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-all duration-300 ${darkMode ? 'bg-slate-900 border-slate-805 text-slate-202' : 'bg-white border-slate-205 text-slate-850'}`}>
          {/* Subtle colorful light leaks */}
          <div className="absolute -top-[10%] -left-[10%] w-[35%] h-[35%] rounded-full bg-violet-500/10 blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-[10%] -right-[10%] w-[35%] h-[35%] rounded-full bg-fuchsia-500/10 blur-[90px] pointer-events-none" />

          {/* Onboarding Header */}
          <div className="flex flex-col items-center text-center space-y-3 mb-8">
            <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-colors shadow-sm ${darkMode ? 'bg-violet-605/10 border-violet-500/30 text-violet-405' : 'bg-violet-50 border-violet-200 text-violet-655'}`}>
              <Compass className="w-7 h-7 text-violet-500 animate-spin-slow" />
            </div>
            
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight leading-tight uppercase">AI Onboarding Assistant</h2>
              <p className={`text-xs ${darkMode ? 'text-slate-450' : 'text-slate-500'} max-w-md`}>
                Specify your target skill requirements. Learnova AI Career Advisor parses learning outcomes, skips redundancies, and compiles a week-by-week timeline.
              </p>
            </div>
          </div>

          {/* Onboarding Form */}
          <form onSubmit={handleOnboardingSubmit} className="space-y-6">
            
            {/* Field 1: Topic */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-405">
                1. What domain do you want to learn?
              </label>
              <div className="relative">
                <Compass className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-500" />
                <input 
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="E.g., Python Backend Engineering, Machine Learning algorithms..."
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-xs sm:text-sm outline-none transition-all focus:ring-1 ${darkMode ? 'bg-slate-950 border-slate-800 focus:border-violet-500/60 focus:ring-violet-500/25 text-slate-100 placeholder-slate-600' : 'bg-slate-50 border-slate-205 focus:border-violet-450 focus:ring-violet-300 text-slate-800 placeholder-slate-400 shadow-xs'}`}
                />
              </div>
            </div>

            {/* Field 2 & 3 Grid: Date and Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Field 2: Target Date */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-405">
                  2. Target Completion Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-500" />
                  <input 
                    type="date"
                    required
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-xs sm:text-sm outline-none transition-all ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-205 text-slate-850'}`}
                  />
                </div>
              </div>

              {/* Field 3: Level */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-405">
                  3. Current Skill Level
                </label>
                <div className="relative">
                  <Layers className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-500" />
                  <select 
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3.5 rounded-xl border text-xs sm:text-sm outline-none transition-all ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-205 text-slate-850'}`}
                  >
                    <option value="none">Beginner (No coding experience)</option>
                    <option value="basic">Intermediate (Know loops, variables)</option>
                    <option value="dev">Advanced Practitioner (Software developer)</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Field 4: Weekly Commitment Hour Cards */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-405">
                4. Weekly Study Hours Commitment
              </label>
              
              <div className="grid grid-cols-3 gap-3">
                {[
                  { val: 5, label: '5 Hours', desc: 'Casual checks' },
                  { val: 15, label: '15 Hours', desc: 'Daily focus' },
                  { val: 30, label: '30+ Hours', desc: 'Intensive Dev' }
                ].map(opt => {
                  const isSel = hours === opt.val;
                  return (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setHours(opt.val)}
                      className={`
                        p-3 rounded-xl border text-left transition-all flex flex-col gap-1 cursor-pointer
                        hover:scale-[1.01]
                        ${isSel
                          ? (darkMode ? 'border-violet-500 bg-violet-605/10 text-violet-300' : 'border-violet-300 bg-violet-50/50 text-violet-750 font-bold')
                          : (darkMode ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-950 text-slate-500 hover:text-slate-350' : 'border-slate-202 bg-slate-50 hover:bg-slate-100 text-slate-600')}
                      `}
                    >
                      <span className="text-xs font-bold">{opt.label}</span>
                      <span className="text-[9px] text-slate-500 leading-none">{opt.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !topic.trim()}
              className="w-full py-4.5 rounded-xl bg-violet-605 hover:bg-violet-500 text-white font-bold text-xs sm:text-sm transition-all focus:scale-[0.99] disabled:opacity-55 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-violet-555/15"
            >
              <span>Compile Target Syllabus</span>
              <Sparkles className="w-4.5 h-4.5 text-amber-300" />
            </button>

          </form>

        </div>

        {/* AI Onboarding Loader Overlays */}
        {loading && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex flex-col items-center justify-center gap-4 text-white font-sans animate-fadeIn">
            <div className="relative w-16 h-16 mb-2">
              <div className="absolute inset-0 rounded-full border-4 border-violet-505/20 border-t-violet-500 animate-spin" />
              <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-violet-400 animate-pulse" />
            </div>
            
            <div className="text-center space-y-1.5 px-4 max-w-sm">
              <p className="text-sm font-extrabold tracking-wide uppercase text-violet-300 font-display">
                {loaderStep === 1 && 'Analyzing learning targets...'}
                {loaderStep === 2 && 'Determining experience calibrations...'}
                {loaderStep === 3 && 'Generating weekly syllabus milestones...'}
                {loaderStep === 4 && 'Curating reference libraries & projects...'}
              </p>
              <p className="text-xs text-slate-500">
                Learnova AI is building your custom learning dashboard
              </p>
            </div>
          </div>
        )}

      </div>
    );
  }

  // 2. STANDARD WIDGET DASHBOARD VIEW
  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className={`relative overflow-hidden rounded-2xl border p-6 md:p-8 transition-colors ${darkMode ? 'border-violet-500/25 bg-gradient-to-r from-slate-900 via-violet-955/20 to-indigo-955/20' : 'border-violet-300 bg-gradient-to-r from-violet-50 via-fuchsia-50 to-indigo-50 shadow-sm text-slate-800'}`}>
        <div className={`absolute right-0 top-0 w-72 h-72 rounded-full blur-3xl -z-10 transition-opacity ${darkMode ? 'from-violet-500/20 to-fuchsia-500/20 bg-gradient-to-br opacity-100' : 'from-violet-300/30 to-fuchsia-300/30 bg-gradient-to-br opacity-50'}`} />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold transition-colors ${darkMode ? 'bg-violet-500/10 border-violet-500/20 text-violet-300' : 'bg-violet-100/60 border-violet-200 text-violet-750'}`}>
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>Personal Study Session Active</span>
            </div>
            <h2 className={`text-2xl md:text-3xl font-bold font-display transition-colors ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>Welcome Back, {user.name}!</h2>
            <p className={`text-sm max-w-lg transition-colors ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              You are mastering <span className="text-violet-605 dark:text-violet-300 font-bold">{activeGoal.topic}</span> at an <span className="capitalize font-semibold">{activeGoal.level}</span> level.
            </p>
          </div>
          
          <div className={`flex items-center gap-4 border p-4 rounded-xl shrink-0 self-start md:self-auto transition-colors ${darkMode ? 'bg-slate-950/60 border-slate-850' : 'bg-white border-slate-205 shadow-sm'}`}>
            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors ${darkMode ? 'bg-violet-600/15 border-violet-500/30 text-violet-405' : 'bg-violet-50 border-violet-202 text-violet-605'}`}>
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className={`text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Points & Level</p>
              <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>Rank: <span className="text-violet-605 dark:text-violet-300 font-bold">{user.rank}</span></p>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className={`mt-8 pt-6 border-t ${darkMode ? 'border-slate-800/40' : 'border-slate-200'}`}>
          <div className={`flex justify-between items-center text-xs font-semibold mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <span>Overall Path Progress</span>
            <span className="text-violet-605 dark:text-violet-300 font-bold">{percentComplete}% Complete</span>
          </div>
          <div className={`w-full h-3 rounded-full overflow-hidden border transition-colors ${darkMode ? 'bg-slate-950 border-slate-900' : 'bg-slate-200 border-slate-250'}`}>
            <div 
              className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 h-full rounded-full transition-all duration-700"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
          <div className={`flex justify-between text-[10px] mt-1.5 ${darkMode ? 'text-slate-500' : 'text-slate-450'}`}>
            <span>{completedSubtasks} of {totalSubtasks} items finished</span>
            <span>Target: {activeGoal.targetDate}</span>
          </div>
        </div>
      </div>

      {/* Grid: Active Module & Study Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Module Panel */}
        <div className={`border rounded-2xl p-6 flex flex-col justify-between transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-205 text-slate-805'}`}>
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <span className={`text-[10px] uppercase font-bold tracking-widest ${darkMode ? 'text-violet-405' : 'text-violet-605'}`}>Current Milestone Target</span>
                <h3 className={`text-base font-bold mt-1 ${darkMode ? 'text-slate-200' : 'text-slate-850'}`}>{activeModule?.title || 'Goal Complete!'}</h3>
              </div>
              <Link to="/roadmap" className={`text-xs font-bold flex items-center gap-1 transition-colors ${darkMode ? 'text-violet-405 hover:text-violet-300' : 'text-violet-605 hover:text-violet-750'}`}>
                <span>View Roadmap</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {activeModule?.description || 'You completed every item in this custom curriculum. Setup a new goal or deep dive into specific modules.'}
            </p>

            {activeModule && (
              <div className="pt-2 space-y-2">
                <p className={`text-xs font-bold uppercase tracking-widest ${darkMode ? 'text-slate-405' : 'text-slate-500'}`}>Tasks to Finish</p>
                <div className="space-y-2">
                  {activeModule.subtasks.map((sub, idx) => (
                    <div 
                      key={idx}
                      onClick={() => toggleSubtask(activeModule.id, sub.title)}
                      className={`
                        p-3 rounded-lg border text-xs font-medium flex items-center justify-between cursor-pointer select-none transition-all duration-200
                        ${sub.completed 
                          ? (darkMode ? 'border-violet-550/20 bg-violet-650/5 text-slate-455 line-through' : 'border-violet-200/50 bg-violet-50/40 text-slate-400 line-through') 
                          : (darkMode ? 'border-slate-805 bg-slate-950/40 hover:bg-slate-900 text-slate-300 hover:text-slate-100' : 'border-slate-150 bg-slate-50 hover:bg-slate-100/50 text-slate-655 hover:text-slate-900')}
                      `}
                    >
                      <span className="truncate pr-2">{sub.title}</span>
                      <div className={`
                        w-4.5 h-4.5 rounded-md border flex items-center justify-center shrink-0 transition-colors
                        ${sub.completed ? 'border-violet-500 bg-violet-605 text-white' : (darkMode ? 'border-slate-700 bg-slate-900' : 'border-slate-300 bg-white')}
                      `}>
                        {sub.completed && <CheckCircle className="w-3.5 h-3.5 fill-violet-750" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Daily Challenges & Streaks */}
        <div className={`border rounded-2xl p-6 flex flex-col justify-between transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-205' : 'bg-white border-slate-205 text-slate-850'}`}>
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Activity className={`w-4.5 h-4.5 ${darkMode ? 'text-violet-405' : 'text-violet-605'}`} />
                <h3 className={`text-sm font-bold ${darkMode ? 'text-slate-202' : 'text-slate-800'}`}>Daily Study Challenges</h3>
              </div>
              <p className={`text-xs ${darkMode ? 'text-slate-450' : 'text-slate-500'}`}>Earn bonus ranking points by hitting targets.</p>
            </div>

            <div className="space-y-3">
              {dailyChallenges.map((task) => (
                <div 
                  key={task.id} 
                  className={`
                    p-3 rounded-xl border flex items-center justify-between gap-3 transition-colors
                    ${task.done 
                      ? (darkMode ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-emerald-250 bg-emerald-50/50') 
                      : (darkMode ? 'border-slate-850 bg-slate-950/40' : 'border-slate-150 bg-slate-50')}
                  `}
                >
                  <div className="min-w-0">
                    <p className={`text-xs font-semibold truncate ${task.done ? 'text-slate-450 line-through' : (darkMode ? 'text-slate-300' : 'text-slate-700')}`}>
                      {task.title}
                    </p>
                    <span className={`text-[10px] font-bold ${darkMode ? 'text-violet-400' : 'text-violet-600'}`}>{task.points}</span>
                  </div>
                  <div className={`
                    w-4.5 h-4.5 rounded-full shrink-0 flex items-center justify-center border transition-colors
                    ${task.done 
                      ? 'bg-emerald-500 border-emerald-500 text-white' 
                      : (darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-300 bg-white')}
                  `}>
                    {task.done && <CheckCircle className="w-3 h-3 text-white fill-emerald-650" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`pt-4 border-t flex items-center justify-between mt-6 ${darkMode ? 'border-slate-800' : 'border-slate-150'}`}>
            <div className="flex items-center gap-2 text-orange-500">
              <Flame className="w-5 h-5 fill-orange-500/10" />
              <span className="text-xs font-bold font-mono">{user.streak} Days Active</span>
            </div>
            <span className={`text-[10px] ${darkMode ? 'text-slate-550' : 'text-slate-400'}`}>Last activity: Today</span>
          </div>
        </div>

      </div>

      {/* Quick Launchpad Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link 
          to="/chat" 
          className={`p-4 rounded-xl border transition-all flex items-center gap-4 group shadow-sm ${darkMode ? 'border-slate-805 bg-slate-900/30 hover:bg-slate-900/70 hover:border-violet-500/20' : 'border-slate-200 bg-white hover:bg-slate-55 hover:border-violet-300'}`}
        >
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${darkMode ? 'bg-violet-650/15 border border-violet-505/20 text-violet-405 group-hover:bg-violet-650/25' : 'bg-violet-50 border border-violet-200 text-violet-605 group-hover:bg-violet-100/50'}`}>
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <p className={`text-xs font-bold ${darkMode ? 'text-slate-205' : 'text-slate-800'}`}>Launch AI Chat Helper</p>
            <p className={`text-[10px] ${darkMode ? 'text-slate-505' : 'text-slate-500'}`}>Solve code concepts instantly</p>
          </div>
        </Link>

        <Link 
          to="/roadmap" 
          className={`p-4 rounded-xl border transition-all flex items-center gap-4 group shadow-sm ${darkMode ? 'border-slate-805 bg-slate-900/30 hover:bg-slate-900/70 hover:border-fuchsia-500/20' : 'border-slate-200 bg-white hover:bg-slate-55 hover:border-fuchsia-300'}`}
        >
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${darkMode ? 'bg-fuchsia-650/15 border border-fuchsia-500/20 text-fuchsia-405 group-hover:bg-fuchsia-650/25' : 'bg-fuchsia-50 border border-fuchsia-200 text-fuchsia-650 group-hover:bg-fuchsia-100/50'}`}>
            <Map className="w-5 h-5" />
          </div>
          <div>
            <p className={`text-xs font-bold ${darkMode ? 'text-slate-205' : 'text-slate-800'}`}>Interactive Roadmap</p>
            <p className={`text-[10px] ${darkMode ? 'text-slate-505' : 'text-slate-500'}`}>Check off study milestones</p>
          </div>
        </Link>

        <Link 
          to="/tracker" 
          className={`p-4 rounded-xl border transition-all flex items-center gap-4 group shadow-sm ${darkMode ? 'border-slate-805 bg-slate-900/30 hover:bg-slate-900/70 hover:border-indigo-500/20' : 'border-slate-200 bg-white hover:bg-slate-55 hover:border-indigo-300'}`}
        >
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${darkMode ? 'bg-indigo-650/15 border border-indigo-500/20 text-indigo-405 group-hover:bg-indigo-650/25' : 'bg-indigo-50 border border-indigo-200 text-indigo-605 group-hover:bg-indigo-100/50'}`}>
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className={`text-xs font-bold ${darkMode ? 'text-slate-205' : 'text-slate-800'}`}>Analytics & Badges</p>
            <p className={`text-[10px] ${darkMode ? 'text-slate-505' : 'text-slate-500'}`}>View stats and study logs</p>
          </div>
        </Link>
      </div>

    </div>
  );
};
