import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { aiService } from '../services/aiService';
import { Compass, BookOpen, Clock, Target, Calendar, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';

export const GoalSetupPage = () => {
  const { saveGoal, setRoadmap, setIsGoalSet, darkMode } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Custom states
  const [topic, setTopic] = useState('React Web Development');
  const [customTopic, setCustomTopic] = useState('');
  const [level, setLevel] = useState('intermediate');
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [learningStyle, setLearningStyle] = useState('hands-on');
  const [targetDate, setTargetDate] = useState('2026-09-30');

  const topicsList = [
    'React Web Development',
    'Machine Learning & DL',
    'Data Structures & Algorithms',
    'Product Management'
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalTopic = topic === 'custom' ? customTopic : topic;
    setLoading(true);
    try {
      const answers = {
        q_prog: level === 'beginner' ? 'none' : level === 'intermediate' ? 'basic' : 'dev',
        q_hours: hoursPerWeek.toString(),
        q_career: 'job'
      };
      
      const result = await aiService.generateLearnerProfileAndRoadmap(finalTopic, answers);
      
      saveGoal({
        topic: result.learnerProfile.goal,
        level: result.learnerProfile.currentLevel,
        hoursPerWeek: Number(hoursPerWeek),
        targetDate: targetDate || result.learnerProfile.targetDateStr
      }, result.roadmap);
      setRoadmap(result.roadmap);
      setIsGoalSet(true);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto py-8">
      {/* Progress timeline indicator */}
      <div className="flex items-center justify-between mb-8 px-4">
        {[1, 2, 3, 4].map((num) => (
          <div key={num} className="flex items-center flex-1 last:flex-initial">
            <div className={`
              w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border transition-all duration-300
              ${step >= num 
                ? 'bg-violet-655 border-violet-500 text-white shadow-md shadow-violet-500/20' 
                : (darkMode ? 'bg-slate-900 border-slate-800 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-400')}
            `}>
              {num}
            </div>
            {num < 4 && (
              <div className={`
                h-0.5 flex-1 mx-2 transition-all duration-500
                ${step > num ? 'bg-violet-505' : (darkMode ? 'bg-slate-800' : 'bg-slate-200')}
              `} />
            )}
          </div>
        ))}
      </div>

      {/* Main card */}
      <div className={`border rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-xl transition-colors ${darkMode ? 'bg-slate-900/60 border-slate-800 text-slate-205' : 'bg-white border-slate-202 text-slate-800'}`}>
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* STEP 1: Select Topic */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-violet-505 dark:text-violet-400">Step 1 of 4</span>
                <h2 className={`text-xl sm:text-2xl font-bold font-display mt-1 ${darkMode ? 'text-slate-100' : 'text-slate-905'}`}>What subject do you want to learn?</h2>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Your AI agent creates custom modules based on your selected topic.</p>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {topicsList.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTopic(t);
                    }}
                    className={`
                      px-4 py-3 rounded-xl border text-left text-sm font-medium transition-all duration-205 cursor-pointer flex items-center gap-3
                      ${topic === t 
                        ? (darkMode ? 'border-violet-500/40 bg-violet-600/10 text-violet-300' : 'border-violet-300 bg-violet-50/50 text-violet-700 font-bold') 
                        : (darkMode ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-900 text-slate-400 hover:text-slate-200' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-800')}
                    `}
                  >
                    <BookOpen className="w-4 h-4 text-violet-500 shrink-0" />
                    <span>{t}</span>
                  </button>
                ))}
                
                <button
                  type="button"
                  onClick={() => setTopic('custom')}
                  className={`
                    px-4 py-3 rounded-xl border text-left text-sm font-medium transition-all duration-205 cursor-pointer flex items-center gap-3
                    ${topic === 'custom' 
                      ? (darkMode ? 'border-violet-500/40 bg-violet-600/10 text-violet-300' : 'border-violet-300 bg-violet-50/50 text-violet-700 font-bold') 
                      : (darkMode ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-900 text-slate-400 hover:text-slate-200' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-800')}
                  `}
                >
                  <Compass className="w-4 h-4 text-violet-500 shrink-0" />
                  <span>Custom Study Subject...</span>
                </button>
              </div>

              {topic === 'custom' && (
                <div className="animate-fadeIn">
                  <input
                    type="text"
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    placeholder="e.g. NextJS Complete Dashboard Dev"
                    className={`w-full px-4 py-3 rounded-xl border outline-none text-sm transition-all ${darkMode ? 'bg-slate-950 border-slate-850 text-slate-200 placeholder-slate-600 focus:border-violet-550 focus:ring-1 focus:ring-violet-500/50' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-violet-400 focus:ring-1 focus:ring-violet-300'}`}
                    required
                  />
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Depth & Experience Level */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-violet-505 dark:text-violet-400">Step 2 of 4</span>
                <h2 className={`text-xl sm:text-2xl font-bold font-display mt-1 ${darkMode ? 'text-slate-100' : 'text-slate-905'}`}>What is your current depth?</h2>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>It scales modules complexity and tasks difficulty to your level.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'beginner', label: 'Beginner', desc: 'No prior background' },
                  { id: 'intermediate', label: 'Intermediate', desc: 'Know basics, build skill' },
                  { id: 'advanced', label: 'Advanced', desc: 'Deep dive, master patterns' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLevel(item.id)}
                    className={`
                      p-4 rounded-xl border text-center text-sm font-medium transition-all duration-200 cursor-pointer flex flex-col gap-2 justify-center items-center h-28
                      ${level === item.id 
                        ? (darkMode ? 'border-violet-500 bg-violet-600/10 text-violet-350 font-bold' : 'border-violet-300 bg-violet-50 text-violet-750 font-bold') 
                        : (darkMode ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-900 text-slate-450 hover:text-slate-200' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-800')}
                    `}
                  >
                    <span className="font-bold text-base">{item.label}</span>
                    <span className={`text-[10px] leading-tight ${darkMode ? 'text-slate-500' : 'text-slate-450'}`}>{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Time Commitment */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-violet-505 dark:text-violet-400">Step 3 of 4</span>
                <h2 className={`text-xl sm:text-2xl font-bold font-display mt-1 ${darkMode ? 'text-slate-100' : 'text-slate-905'}`}>How much time will you commit?</h2>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Estimates weekly goals based on hours committed per week.</p>
              </div>

              <div className={`p-4 rounded-2xl border flex items-center justify-between ${darkMode ? 'bg-slate-950 border-slate-850' : 'bg-slate-50 border-slate-200 shadow-sm'}`}>
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-violet-550" />
                  <div>
                    <p className={`text-xl font-extrabold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>{hoursPerWeek} hrs</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-450'}`}>Per Week Commitment</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold uppercase tracking-wider text-violet-505 dark:text-violet-400">
                    {hoursPerWeek <= 5 ? 'Light Learner' : hoursPerWeek <= 15 ? 'Balanced Study' : 'Intensive Sprint'}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <input 
                  type="range"
                  min="2"
                  max="40"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(e.target.value)}
                  className="w-full accent-violet-650 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer transition-colors"
                />
                <div className={`flex justify-between text-xs ${darkMode ? 'text-slate-500' : 'text-slate-450'}`}>
                  <span>2 hrs/wk</span>
                  <span>40 hrs/wk</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Learning Model & Target Date */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-violet-505 dark:text-violet-400">Step 4 of 4</span>
                <h2 className={`text-xl sm:text-2xl font-bold font-display mt-1 ${darkMode ? 'text-slate-100' : 'text-slate-905'}`}>Complete preferences & Target</h2>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Final parameters for curriculum creation.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Learning Model</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: 'hands-on', label: 'Hands-on Coding' },
                      { id: 'structured-theory', label: 'Theory & Quizzes' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setLearningStyle(item.id)}
                        className={`
                          p-3 rounded-xl border text-center text-xs font-semibold transition-all duration-200 cursor-pointer
                          ${learningStyle === item.id 
                            ? (darkMode ? 'border-violet-500 bg-violet-600/10 text-violet-300 font-bold' : 'border-violet-300 bg-violet-50 text-violet-750 font-bold') 
                            : (darkMode ? 'border-slate-850 bg-slate-950/40 hover:bg-slate-900 text-slate-405 hover:text-slate-200' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-800')}
                        `}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-bold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Goal Finish Target Date</label>
                  <div className="relative">
                    <Calendar className={`absolute left-3 top-3.5 w-4.5 h-4.5 ${darkMode ? 'text-slate-550' : 'text-slate-400'}`} />
                    <input 
                      type="date"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border outline-none text-sm transition-all ${darkMode ? 'bg-slate-950 border-slate-850 text-slate-200 focus:border-violet-550 focus:ring-1' : 'bg-slate-50 border-slate-205 text-slate-800 focus:border-violet-400 focus:ring-1'}`}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Nav Actions */}
          <div className={`flex justify-between items-center pt-4 border-t ${darkMode ? 'border-slate-800/80' : 'border-slate-200'}`}>
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-805'}`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'}`}
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4 text-violet-500" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-605 to-fuchsia-605 hover:from-violet-505 hover:to-fuchsia-505 font-bold text-white shadow-lg shadow-violet-550/20 hover:shadow-violet-500/35 transition-all text-sm cursor-pointer"
              >
                <span>Construct Learning Roadmap</span>
                <Target className="w-4 h-4 text-amber-300" />
              </button>
            )}
          </div>

        </form>
      </div>

      {/* AI Onboarding Loader Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex flex-col items-center justify-center gap-4 text-white font-sans animate-fadeIn">
          <div className="relative w-16 h-16 mb-2">
            <div className="absolute inset-0 rounded-full border-4 border-violet-505/20 border-t-violet-500 animate-spin" />
            <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-violet-400 animate-pulse" />
          </div>
          
          <div className="text-center space-y-1.5 px-4 max-w-sm">
            <p className="text-sm font-extrabold tracking-wide uppercase text-violet-300 font-display">
              Compiling Personal Goals...
            </p>
            <p className="text-xs text-slate-500">
              Learnova AI is building your custom learning dashboard
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
