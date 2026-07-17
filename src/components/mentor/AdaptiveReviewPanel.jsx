import React, { useState } from 'react';
import { Award, Flame, AlertTriangle, Play, CheckCircle, HelpCircle, Activity, Sparkles, MoveRight } from 'lucide-react';
import { aiService } from '../../services/aiService';

export const AdaptiveReviewPanel = ({ activeGoal, roadmap, overallPercentage, user, onAdaptRoadmap, darkMode }) => {
  const [weeklyReport, setWeeklyReport] = useState(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [oopReasoning, setOopReasoning] = useState('');

  // 1. Fetch Weekly review report card
  const handleFetchReview = async () => {
    setReviewLoading(true);
    try {
      const report = await aiService.generateWeeklyReview(activeGoal.topic, overallPercentage || 25);
      setWeeklyReport(report);
    } catch (err) {
      console.error(err);
    } finally {
      setReviewLoading(false);
    }
  };

  // 2. Trigger OOP timeline adjustment simulation
  const handleTriggerOOP = async () => {
    try {
      const result = await aiService.simulateAdaptiveOOPAdjustment(roadmap);
      if (result.adjusted) {
        onAdaptRoadmap(result.roadmap);
        setOopReasoning(result.message);
      } else {
        setOopReasoning(result.message || "OOP revision week already active in timeline.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // 3. Dynamic personalized motivation based on user metrics
  const getPersonalizedMotivation = () => {
    if (user.streak >= 5) {
      return `Based on your outstanding consistency of ${user.streak} days streak, you have an excellent chance of becoming job-ready and completing '${activeGoal.topic}' before your target date of ${activeGoal.targetDate}. Keep the fire burning!`;
    }
    return `You have scored ${user.points} XP. Establishing a study routine is key to retention. Complete at least one subtask milestone today to activate booster points.`;
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Play Test Operations Board */}
      <div className={`p-5 rounded-2xl border transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-205' : 'bg-white border-slate-205 text-slate-850'}`}>
        <div className="mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider font-display">Adaptive Learning Simulators</h3>
          <span className="text-[10px] text-slate-500 block mt-1">Simulate AI diagnostic adaptation and reviews directly:</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Review button */}
          <button
            type="button"
            onClick={handleFetchReview}
            disabled={reviewLoading}
            className={`p-3.5 rounded-xl border font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer ${darkMode ? 'border-slate-850 hover:bg-slate-800 text-slate-200' : 'border-slate-200 hover:bg-slate-50 text-slate-700 shadow-sm'}`}
          >
            <Activity className="w-4 h-4 text-violet-500 animate-pulse animate-spin-slow" />
            <span>{reviewLoading ? 'Loading Review...' : 'Generate Weekly AI Mentor Review'}</span>
          </button>
          
          {/* OOP Weakness button */}
          <button
            type="button"
            onClick={handleTriggerOOP}
            className="p-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer shadow-rose-500/10 hover:shadow-rose-500/20"
          >
            <AlertTriangle className="w-4 h-4 text-amber-300" />
            <span>Simulate OOP Weakness Adjustments</span>
          </button>
        </div>

        {oopReasoning && (
          <div className="mt-4 p-4 rounded-xl border border-rose-500/25 bg-rose-500/5 text-xs text-rose-650 dark:text-rose-400 font-medium leading-relaxed animate-fadeIn">
            <span className="font-extrabold uppercase text-[10px] block mb-1">AI Adaptive Routing:</span>
            {oopReasoning}
          </div>
        )}
      </div>

      {/* 2. Mentor report card deck */}
      {weeklyReport && (
        <div className={`p-6 rounded-2xl border transition-colors shadow-lg animate-fadeIn ${darkMode ? 'bg-slate-900 border-slate-805 text-slate-202' : 'bg-white border-slate-205 text-slate-800'}`}>
          <div className="flex items-center gap-2 mb-4 border-b pb-3 dark:border-slate-800">
            <Activity className="w-5 h-5 text-violet-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider">{weeklyReport.title}</h3>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold leading-relaxed text-slate-655 dark:text-slate-350">
              {weeklyReport.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 block leading-none">Subtopics Mastered:</span>
                <div className="flex flex-wrap gap-1">
                  {weeklyReport.strengths.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-full border text-[9px] font-bold bg-emerald-500/10 border-emerald-505/20 text-emerald-600 dark:text-emerald-400">{s}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 block leading-none">Should Revise:</span>
                <div className="flex flex-wrap gap-1">
                  {weeklyReport.improvements.map((imp, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-full border text-[9px] font-bold bg-rose-500/10 border-rose-505/25 text-rose-600 dark:text-rose-400">{imp}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className={`p-3.5 rounded-xl border transition-colors text-[10px] leading-relaxed flex items-start gap-2.5 ${darkMode ? 'bg-slate-950/40 border-slate-850/80' : 'bg-slate-50 border-slate-202'}`}>
              <CheckCircle className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold uppercase block mb-1">Mentor Weekly Recommendation:</span>
                {weeklyReport.actionNudge}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. AI Motivation panel */}
      <div className={`p-5 rounded-2xl border transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-205' : 'bg-white border-slate-205 text-slate-850'}`}>
        <div className="flex items-start gap-3">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-505/10 shrink-0 mt-0.5 animate-pulse" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase tracking-wider">AI Motivation Engine</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              {getPersonalizedMotivation()}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
