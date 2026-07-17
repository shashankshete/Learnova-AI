import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  Zap, 
  Target, 
  MessageSquareCode, 
  TrendingUp, 
  Map, 
  Sparkles, 
  Play, 
  CheckCircle,
  Code
} from 'lucide-react';

export const LandingPage = () => {
  const { darkMode } = useApp();

  return (
    <div className={`relative min-h-screen overflow-hidden font-sans flex flex-col justify-between transition-colors ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#fbfbfa] text-slate-800'}`}>
      {/* Background Decorative Glows */}
      <div className={`absolute top-[-10%] left-[-15%] w-[50%] h-[50%] rounded-full blur-[120px] transition-opacity ${darkMode ? 'bg-violet-600/10 opacity-100' : 'bg-violet-600/5 opacity-50'}`} />
      <div className={`absolute bottom-[20%] right-[-10%] w-[45%] h-[45%] rounded-full blur-[120px] transition-opacity ${darkMode ? 'bg-indigo-600/10 opacity-100' : 'bg-indigo-600/5 opacity-50'}`} />

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-16 pb-24 z-10 max-w-5xl mx-auto">
        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold mb-6 animate-pulse transition-colors ${darkMode ? 'bg-violet-500/10 border-violet-500/30 text-violet-300' : 'bg-violet-50 border-violet-200 text-violet-600'}`}>
          <Sparkles className="w-3.5 h-3.5" />
          <span>Your Intelligent Personal Learning Agent</span>
        </div>

        <h1 className={`text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-display max-w-4xl mb-6 leading-tight transition-colors ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
          Supercharge your study with <br />
          <span className="bg-gradient-to-r from-violet-550 via-fuchsia-500 to-indigo-500 dark:from-violet-400 dark:via-fuchsia-400 dark:to-indigo-400 bg-clip-text text-transparent">
            AI-Driven Roadmaps
          </span>
        </h1>

        <p className={`text-base sm:text-xl max-w-2xl mb-10 leading-relaxed transition-colors ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Set custom goals, generate personalized module timelines, query our intelligent study assistant, and lock in daily streaks. Master any subject, organized and streamlined.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Link 
            to="/login" 
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-505 hover:to-indigo-505 font-bold text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/30 transition-all text-base flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Start Free Journey</span>
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          </Link>
          <a 
            href="#features" 
            className={`px-8 py-4 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 ${darkMode ? 'border-slate-800 bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-slate-100' : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 shadow-sm'}`}
          >
            <span>Explore Features</span>
          </a>
        </div>

        {/* Floating Mockup Preview Card */}
        <div className={`w-full max-w-3xl rounded-2xl border p-1.5 backdrop-blur-xl transition-all ${darkMode ? 'border-slate-800/80 bg-slate-900/40 shadow-2xl' : 'border-slate-200 bg-slate-100/50 shadow-lg'}`}>
          <div className={`rounded-xl border p-4 sm:p-6 text-left transition-colors ${darkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'}`}>
            <div className={`flex items-center justify-between border-b pb-4 mb-4 ${darkMode ? 'border-slate-900' : 'border-slate-100'}`}>
              <div className="flex items-center gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-rose-500" />
                <div className="w-3.5 h-3.5 rounded-full bg-amber-500" />
                <div className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
              </div>
              <span className={`text-xs font-mono ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>roadmaps/react-web-development.json</span>
            </div>
            
            <div className="space-y-4">
              <div className={`flex items-start gap-4 p-3 rounded-lg border transition-colors ${darkMode ? 'bg-violet-600/10 border-violet-500/20' : 'bg-violet-50 border-violet-100'}`}>
                <CheckCircle className="w-5 h-5 text-violet-500 mt-0.5 shrink-0" />
                <div>
                  <h3 className={`text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>Module 1: HTML5 Semantics & DOM basics</h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Status: Complete • 100% Points Earned</p>
                </div>
              </div>
              
              <div className={`flex items-start gap-4 p-3 rounded-lg border transition-colors ${darkMode ? 'border-slate-900 bg-slate-900/20' : 'border-slate-200 bg-slate-50'}`}>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs font-medium shrink-0 ${darkMode ? 'border-slate-800 text-slate-500' : 'border-slate-350 text-slate-500'}`}>2</div>
                <div>
                  <h3 className={`text-sm font-bold ${darkMode ? 'text-slate-300' : 'text-slate-800'}`}>Module 2: Advanced Modern CSS & Tailwind systems</h3>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Active State • 2/4 Sub lessons complete</p>
                  <div className={`w-48 h-1.5 rounded-full mt-2 overflow-hidden transition-colors ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                    <div className="bg-violet-600 h-full w-[50%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section id="features" className={`py-24 border-t relative z-10 transition-colors ${darkMode ? 'border-slate-900 bg-slate-900/20' : 'border-slate-200 bg-slate-50'}`}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className={`text-3xl sm:text-4xl font-extrabold font-display mb-4 transition-colors ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
              Equipped with Everything to Learn
            </h2>
            <p className={`${darkMode ? 'text-slate-400' : 'text-slate-650'}`}>
              Learnova AI removes cognitive overload by converting your generic learning aspirations into actionable modules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col gap-4 ${darkMode ? 'border-slate-850 bg-slate-900/40 hover:bg-slate-900/70 hover:border-violet-500/20 text-slate-205' : 'border-slate-200 bg-white hover:bg-slate-50/50 hover:border-violet-400/40 text-slate-800 shadow-sm'}`}>
              <div className="w-12 h-12 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center text-violet-505 dark:text-violet-405">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Custom Goal Planner</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Answer simple questions about your schedule and scope, and watch layout modules form immediately.
              </p>
            </div>

            {/* Feature 2 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col gap-4 ${darkMode ? 'border-slate-850 bg-slate-900/40 hover:bg-slate-900/70 hover:border-violet-500/20 text-slate-205' : 'border-slate-200 bg-white hover:bg-slate-50/50 hover:border-violet-400/40 text-slate-800 shadow-sm'}`}>
              <div className="w-12 h-12 rounded-xl bg-fuchsia-600/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-505 dark:text-fuchsia-405">
                <Map className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Interactive Roadmap</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Step-by-step module breakdown containing direct resources, quick quizzes, and tasks checking.
              </p>
            </div>

            {/* Feature 3 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col gap-4 ${darkMode ? 'border-slate-850 bg-slate-900/40 hover:bg-slate-900/70 hover:border-violet-500/20 text-slate-205' : 'border-slate-200 bg-white hover:bg-slate-50/50 hover:border-violet-400/40 text-slate-800 shadow-sm'}`}>
              <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-505 dark:text-indigo-405">
                <MessageSquareCode className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Intelligent Study Chat</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Stuck at a topic? Instantly ask the assistant for summaries, complex terms breakdown, or practice sets.
              </p>
            </div>

            {/* Feature 4 */}
            <div className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col gap-4 ${darkMode ? 'border-slate-850 bg-slate-900/40 hover:bg-slate-900/70 hover:border-violet-500/20 text-slate-205' : 'border-slate-200 bg-white hover:bg-slate-50/50 hover:border-violet-400/40 text-slate-800 shadow-sm'}`}>
              <div className="w-12 h-12 rounded-xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center text-emerald-550 dark:text-emerald-405">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Streak & Points Hub</h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Maintain study streaks, collect learning points on module completions, and unlock rankings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-8 px-6 text-center text-xs z-10 w-full transition-colors ${darkMode ? 'border-slate-900 text-slate-500' : 'border-slate-200 text-slate-450'}`}>
        <p>© 2026 Learnova AI. Designed with React + Tailwind. All Mock Rights Reserved.</p>
      </footer>
    </div>
  );
};
