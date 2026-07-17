import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { aiService } from '../services/aiService';
import { Questionnaire } from '../components/mentor/Questionnaire';
import { ProfileDiagnosis } from '../components/mentor/ProfileDiagnosis';
import { PersonalizedRoadmap } from '../components/mentor/PersonalizedRoadmap';
import { MentorReasoning } from '../components/mentor/MentorReasoning';
import { ResourceShelf } from '../components/mentor/ResourceShelf';
import { ProjectBoard } from '../components/mentor/ProjectBoard';
import { AdaptiveReviewPanel } from '../components/mentor/AdaptiveReviewPanel';
import { EmptyState } from '../components/EmptyState';

import { 
  Sparkles, 
  Search, 
  Goal,
  BookOpen, 
  Activity, 
  Layers, 
  Cpu
} from 'lucide-react';

export const AIChatAssistantPage = () => {
  const { 
    activeGoal, 
    saveGoal, 
    roadmap, 
    setRoadmap,
    toggleSubtask, 
    user, 
    setUser,
    isGoalSet,
    setIsGoalSet,
    darkMode,
    chatMessages,
    sendChatMessage,
    clearChatHistory,
    updateActiveRoadmap
  } = useApp();

  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    sendChatMessage(chatInput);
    setChatInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
    }, 1200);
  };

  const handlePromptChipClick = (promptText) => {
    sendChatMessage(promptText);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 1200);
  };

  if (!isGoalSet) {
    return (
      <EmptyState 
        title="No active learning goal yet"
        description="Verify your programming proficiency and study pace on the onboarding page to unlock personalized coaching chat sessions."
        buttonText="Generate Personalized Roadmap"
        targetPath="/dashboard"
      />
    );
  }

  // Page Step State: 'input' | 'interview' | 'analysis'
  const [step, setStep] = useState(isGoalSet ? 'analysis' : 'input');
  
  // Loading indicators
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);

  // Assistant states
  const [goalText, setGoalText] = useState('');
  const [questions, setQuestions] = useState([]);
  const [analysisResult, setAnalysisResult] = useState(null);

  // Initialize analysisResult if goal is already active in global state
  useEffect(() => {
    if (isGoalSet && activeGoal && roadmap.length > 0 && !analysisResult) {
      const isML = activeGoal.topic.toLowerCase().includes('machine') || activeGoal.topic.toLowerCase().includes('learning') || activeGoal.topic.toLowerCase().includes('data');
      
      // Default reasoning and resource profiles
      const mockReasoning = {
        whyChosen: `We designed this roadmap specifically to tackle your career goal of '${activeGoal.topic}' from a '${activeGoal.level}' standpoint. It adjusts weekly study workloads to your requirements.`,
        whySkipped: isML 
          ? `We bypassed advanced theoretical modeling calculus, focusing primarily on Python core libraries (NumPy, Pandas, Scikit-Learn).`
          : `We skipped legacy libraries and configurations, focusing directly on modern React Components, state tools, and Tailwind layouts.`,
        estExplanation: `We estimate ${roadmap.length} weeks predicated on your commitment settings. This gives ample time to complete the weekly milestones.`,
        resourcesJustification: `Materials are selected to support active coding challenges and provide quick document reference points.`
      };

      const mockResources = isML 
        ? [
            { category: 'Documentation', title: 'NumPy User Guide', url: 'https://numpy.org', desc: 'Array operations math guide.' },
            { category: 'YouTube', title: 'StatQuest by Josh Starmer', url: 'https://youtube.com', desc: 'Visual models logic explanations.' },
            { category: 'Courses', title: 'Machine Learning with SciKit-Learn', url: 'https://scikit-learn.org', desc: 'Hands on fitting datasets.' },
            { category: 'Practice Websites', title: 'Kaggle Kernels', url: 'https://kaggle.com', desc: 'Public learning notebooks references.' }
          ]
        : [
            { category: 'Documentation', title: 'MDN Web Javascript docs', url: 'https://developer.mozilla.org', desc: 'Reference on prototypes, loops, scopes.' },
            { category: 'Courses', title: 'The Modern JS Udemy masterclass', url: 'https://udemy.com', desc: 'Comprehensive JS theory.' },
            { category: 'YouTube', title: 'Traversy Media Tailwind crashcourse', url: 'https://youtube.com', desc: 'Responsive layouts coding tutorial.' },
            { category: 'GitHub', title: 'React Hooks Patterns Repo', url: 'https://github.com', desc: 'Clean reusable hooks code templates.' }
          ];

      const mockProjects = isML
        ? [
            { difficulty: 'Beginner', title: 'Housing Prices Predictor', skills: 'Python, NumPy, Linear Regression', time: '10 hrs', value: 'Medium' },
            { difficulty: 'Intermediate', title: 'Iris Dataset Classification', skills: 'Pandas EDA, Decision Trees Classifier', time: '15 hrs', value: 'High' },
            { difficulty: 'Advanced', title: 'Customer Churn Forecast Engine', skills: 'XGBoost regression, Hyperparameter tuning', time: '25 hrs', value: 'Outstanding' }
          ]
        : [
            { difficulty: 'Beginner', title: 'Sleek Landing Page Template', skills: 'Semantic HTML, CSS grid layouts', time: '8 hrs', value: 'Medium' },
            { difficulty: 'Intermediate', title: 'Interactive To-Do State Planner', skills: 'React hooks state array operations', time: '12 hrs', value: 'High' },
            { difficulty: 'Advanced', title: 'SaaS Dashboard Portal Shell', skills: 'Context hooks state, theme persistence select', time: '20 hrs', value: 'Outstanding' }
          ];

      setAnalysisResult({
        learnerProfile: {
          goal: activeGoal.topic,
          currentLevel: activeGoal.level === 'beginner' ? 'Novice' : activeGoal.level === 'intermediate' ? 'Rookie' : 'Advanced Practitioner',
          strengths: isML ? ['Analytical Math', 'Basic Logic'] : ['HTML Structure', 'Curiosity'],
          weaknesses: isML ? ['Matrix Calculus', 'Pandas parsing'] : ['Prototypes JavaScript scope', 'State syncing'],
          estWeeks: roadmap.length,
          totalEstHours: roadmap.length * activeGoal.hoursPerWeek,
          targetDateStr: activeGoal.targetDate,
          confidenceScore: activeGoal.level === 'beginner' ? 70 : 85,
          difficultyRating: isML ? 'High (Mathematical algorithms)' : 'Medium (Framework configurations)',
          recommendedPace: activeGoal.hoursPerWeek <= 5 ? 'Light Pace' : 'Balanced Pace',
          careerReadinessScore: 65
        },
        reasoning: mockReasoning,
        resources: mockResources,
        projects: mockProjects
      });
    }
  }, [isGoalSet, activeGoal, roadmap, analysisResult]);

  // Handle Initial Goal Text Submit -> Fetch Questionnaire Questions
  const handleInitiateGoal = async (e) => {
    e.preventDefault();
    if (!goalText.trim()) return;

    setLoadingQuestions(true);
    try {
      const qCodes = await aiService.generateFollowUpQuestions(goalText);
      setQuestions(qCodes);
      setStep('interview');
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingQuestions(false);
    }
  };

  // Handle Questionnaire Answers Submit -> Compile Learner Profile and Custom Roadmap
  const handleQuestionnaireSubmit = async (answers) => {
    setLoadingAnalysis(true);
    try {
      const result = await aiService.generateLearnerProfileAndRoadmap(goalText, answers);
      
      // Update global context: target dates, roadmap template overrides
      saveGoal({
        topic: result.learnerProfile.goal,
        level: result.learnerProfile.currentLevel,
        hoursPerWeek: answers.q_hours ? parseInt(answers.q_hours, 10) : 15,
        targetDate: result.learnerProfile.targetDateStr
      }, result.roadmap);
      
      setIsGoalSet(true);

      // Save locally
      setAnalysisResult(result);
      setStep('analysis');
      setGoalText('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAnalysis(false);
    }
  };

  // Callback to sync modified adaptive roadmap arrays (OOP Revision Week injection)
  const handleAdaptRoadmap = (updatedRoadmap) => {
    updateActiveRoadmap(updatedRoadmap);
    // Expand estimated weeks statistic in profile
    if (analysisResult) {
      setAnalysisResult(prev => ({
        ...prev,
        learnerProfile: {
          ...prev.learnerProfile,
          estWeeks: updatedRoadmap.length,
          totalEstHours: updatedRoadmap.length * 15 // default commit
        }
      }));
    }
  };

  const loadSuggestion = (text) => {
    setGoalText(text);
  };

  // Suggestion goal prompts
  const suggestionsList = [
    "I want to become a Data Scientist in 6 months.",
    "I want to build full stack web apps using React.",
    "Learn Advanced Machine Learning models."
  ];

  // Derive metrics percentage
  const totalSubtasks = roadmap.reduce((acc, m) => acc + m.subtasks.length, 0);
  const completedSubtasks = roadmap.reduce((acc, m) => acc + m.subtasks.filter(s => s.completed).length, 0);
  const overallPercentage = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  return (
    <div className="space-y-6">
      
      {/* 1. INPUT STEP: Goals setup search term */}
      {step === 'input' && (
        <div className={`p-6 sm:p-8 rounded-2xl border transition-colors shadow-sm max-w-xl mx-auto w-full ${darkMode ? 'bg-slate-900 border-slate-805 text-slate-205' : 'bg-white border-slate-205 text-slate-800'}`}>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-violet-500 animate-pulse animate-spin-slow" />
            <h2 className="text-base font-bold tracking-tight uppercase">AI Personal Learning Mentor</h2>
          </div>
          <p className={`text-xs ${darkMode ? 'text-slate-450' : 'text-slate-500'} leading-relaxed mb-6`}>
            Instead of standard placeholder checklists, Learnova's Career Advisor analyses your profile, creates modular week milestones, skips redundancies, and adapts topics if weaknesses are detected. Let's state your final objective below.
          </p>

          <form onSubmit={handleInitiateGoal} className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
              <input 
                type="text"
                value={goalText}
                onChange={(e) => setGoalText(e.target.value)}
                placeholder="E.g., I want to become a Data Scientist in 6 months..."
                className={`w-full pl-10 pr-4 py-3 rounded-xl border outline-none text-xs sm:text-sm font-sans transition-all focus:ring-1 ${darkMode ? 'bg-slate-950 border-slate-850 focus:border-violet-550 text-slate-200 placeholder-slate-600 focus:ring-violet-500/30' : 'bg-slate-50 border-slate-200 focus:border-violet-400 text-slate-800 placeholder-slate-400 focus:ring-violet-300'}`}
              />
            </div>
            
            <button
              type="submit"
              disabled={loadingQuestions || !goalText.trim()}
              className="w-full py-3.5 rounded-xl bg-violet-605 hover:bg-violet-500 text-white font-bold text-xs sm:text-sm transition-all focus:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-violet-500/10 hover:shadow-violet-500/20"
            >
              <span>{loadingQuestions ? 'Analyzing Goal Scope...' : 'Consult Career Agent'}</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </form>

          {/* Prompt Chips */}
          <div className="mt-5 flex flex-wrap gap-2 items-center">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mr-1">Suggested Targets:</span>
            {suggestionsList.map((text, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => loadSuggestion(text)}
                className={`px-3 py-1.5 rounded-full border text-[10px] font-semibold transition-all cursor-pointer ${darkMode ? 'border-slate-800 bg-slate-950/60 hover:bg-slate-900 text-slate-400 hover:text-slate-200' : 'border-slate-202 bg-white hover:bg-slate-100 text-slate-650 hover:text-slate-900'}`}
              >
                {text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2. INTERVIEW STEP: Questionnaire selection cards */}
      {step === 'interview' && questions.length > 0 && (
        <Questionnaire
          questions={questions}
          onSubmit={handleQuestionnaireSubmit}
          onBack={() => setStep('input')}
          darkMode={darkMode}
        />
      )}

      {/* 3. DIAGNOSTICS DASHBOARD: Full tailored cards list */}
      {step === 'analysis' && analysisResult && (
        <div className="space-y-6">
          
          {/* Diagnostic status banner with resetting agent terminal */}
          <div className={`p-5 rounded-2xl border transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-202' : 'bg-white border-slate-205 text-slate-800'}`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <Cpu className="w-4.5 h-4.5 text-violet-505 dark:text-violet-405 animate-pulse" />
                  <h2 className="text-xs font-bold uppercase tracking-wider font-display">Personal Learning Workspace Console</h2>
                </div>
                <p className="text-[10px] text-slate-500">AI Personal Mentor diagnosing study path patterns</p>
              </div>

              <button
                type="button"
                onClick={() => setStep('input')}
                className={`px-4 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${darkMode ? 'border-slate-800 hover:bg-slate-850 text-slate-300' : 'border-slate-202 hover:bg-slate-50 text-slate-650 shadow-sm'}`}
              >
                Set New Goal
              </button>
            </div>
          </div>

          {/* Dual Panel Layout grid mapping diagnostic cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* Left side: Curriculum details, weekly timelines, why logic explanation */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* ProfileDiagnosis view */}
              <ProfileDiagnosis 
                profile={analysisResult.learnerProfile}
                darkMode={darkMode}
              />

              {/* Mentor reasoning details logic card */}
              <MentorReasoning
                reasoning={analysisResult.reasoning}
                darkMode={darkMode}
              />

              {/* Personalized Roadmap Week checklist tree */}
              <PersonalizedRoadmap
                roadmap={roadmap}
                toggleSubtask={toggleSubtask}
                activeGoal={activeGoal}
                darkMode={darkMode}
              />

            </div>

            {/* Right side: Adaptive test panels, materials shelves, projects recommendations */}
            <div className="space-y-6">
              
              {/* Adaptive control simulators & motivation deck */}
              <AdaptiveReviewPanel
                activeGoal={activeGoal}
                roadmap={roadmap}
                overallPercentage={overallPercentage}
                user={user}
                onAdaptRoadmap={handleAdaptRoadmap}
                darkMode={darkMode}
              />

              {/*Recommended resources shelf*/}
              <ResourceShelf
                resources={analysisResult.resources}
                darkMode={darkMode}
              />

              {/* Portfolios recommended projects */}
              <ProjectBoard
                projects={analysisResult.projects}
                darkMode={darkMode}
              />

            </div>

          </div>

          {/* Conversational AI Mentor Chat Section */}
          <div className={`mt-8 border rounded-2xl p-6 transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-205 text-slate-808 shadow-xs'}`}>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800/40">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-violet-500 animate-pulse" />
                <div>
                  <h3 className={`text-sm font-extrabold tracking-tight uppercase ${darkMode ? 'text-slate-100' : 'text-slate-850'}`}>
                    Chat with Learnova AI Mentor
                  </h3>
                  <p className="text-[10px] text-slate-500 font-semibold mt-0.5">
                    Speak directly to your AI Coach for code reviews, concepts clarification, and interview prep.
                  </p>
                </div>
              </div>

              {chatMessages.length > 0 && (
                <button
                  type="button"
                  onClick={clearChatHistory}
                  className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold transition-all cursor-pointer ${darkMode ? 'border-slate-800 hover:bg-slate-850 text-rose-455' : 'border-slate-202 hover:bg-rose-50 text-rose-600 shadow-xs'}`}
                >
                  Clear Logs
                </button>
              )}
            </div>

            {/* Chat Messages container */}
            <div className="my-4 min-h-[220px] max-h-[365px] overflow-y-auto pr-2 space-y-4">
              {chatMessages.length === 0 ? (
                <div className="text-center py-6 space-y-4 max-w-md mx-auto w-full">
                  <div className={`w-10 h-10 rounded-xl mx-auto flex items-center justify-center transition-colors ${darkMode ? 'bg-violet-650/15 border border-violet-500/20 text-violet-405' : 'bg-violet-50 border border-violet-200 text-violet-655'}`}>
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className={`text-xs font-extrabold uppercase tracking-wide ${darkMode ? 'text-slate-200' : 'text-slate-805'}`}>
                      Initialize Mentoring Session
                    </p>
                    <p className={`text-[10px] ${darkMode ? 'text-slate-500' : 'text-slate-450'} mt-1`}>
                      Your questions will be answered within the context of {activeGoal.topic} at a {activeGoal.level} level. Click a prompt below to begin.
                    </p>
                  </div>

                  {/* Suggestion Chips */}
                  <div className="pt-2 flex flex-wrap gap-2 justify-center">
                    {[
                      { text: "Explain the core concept checklist", label: "Explain concept" },
                      { text: "Write clean code template structure", label: "Code Example" },
                      { text: "Explain weekly milestones and target dates", label: "Roadmap Check" },
                      { text: "Help me practice mock interview questions", label: "Mock Interview" },
                      { text: "Recommend project ideas to expand portfolio", label: "Project Ideas" }
                    ].map((chip, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handlePromptChipClick(chip.text)}
                        className={`px-3 py-1.5 rounded-full border text-[10px] font-bold transition-all hover:scale-[1.01] cursor-pointer ${darkMode ? 'border-slate-800 bg-slate-950/60 hover:bg-slate-900 text-slate-400' : 'border-slate-202 bg-white hover:bg-slate-100 text-slate-650 shadow-xs'}`}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {chatMessages.map((msg) => {
                    const isAi = msg.sender === 'ai';
                    return (
                      <div 
                        key={msg.id}
                        className={`flex flex-col ${isAi ? 'items-start' : 'items-end'} space-y-1`}
                      >
                        <div className={`
                          px-4 py-3 rounded-2xl text-[11px] sm:text-xs max-w-xl leading-relaxed whitespace-pre-wrap font-sans
                          ${isAi
                            ? (darkMode ? 'bg-slate-950 border border-slate-850/60 text-slate-200' : 'bg-slate-50 border border-slate-200 text-slate-800')
                            : (darkMode ? 'bg-violet-650/20 border border-violet-500/20 text-violet-300' : 'bg-violet-605 text-white shadow-sm')}
                        `}>
                          {msg.text.includes('```') ? (
                            <div>
                              {msg.text.split('```').map((chunk, i) => {
                                if (i % 2 === 1) {
                                  const rawCode = chunk.substring(chunk.indexOf('\n') + 1);
                                  return (
                                    <pre 
                                      key={i} 
                                      className={`p-3 rounded-xl border font-mono text-[10px] overflow-x-auto my-2 whitespace-pre-wrap ${darkMode ? 'bg-slate-990 border-slate-900 text-violet-350' : 'bg-slate-100 border-slate-200 text-violet-900'}`}
                                    >
                                      <code>{rawCode}</code>
                                    </pre>
                                  );
                                }
                                return <span key={i}>{chunk}</span>;
                              })}
                            </div>
                          ) : (
                            <span>{msg.text}</span>
                          )}
                        </div>

                        <span className={`text-[9px] px-1 font-mono ${darkMode ? 'text-slate-550' : 'text-slate-400'}`}>
                          {isAi ? 'Learnova Mentor' : user.name} • {msg.timestamp}
                        </span>
                      </div>
                    );
                  })}

                  {isTyping && (
                    <div className="flex flex-col items-start space-y-1">
                      <div className={`px-4 py-3 rounded-2xl flex items-center gap-1.5 border ${darkMode ? 'bg-slate-950 border-slate-850' : 'bg-slate-50 border border-slate-200 shadow-xs'}`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-405 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-405 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-405 animate-bounce" style={{ animationDelay: '300ms' }} />
                        <span className={`text-[10px] font-semibold pl-1 ${darkMode ? 'text-slate-550' : 'text-slate-450'}`}>AI Mentor is analyzing...</span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {chatMessages.length > 0 && (
              <form onSubmit={handleSendChat} className="flex gap-3 pt-3 border-t border-slate-800/40">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={`Ask a coding question, mock interview query, or request career guidance...`}
                  className={`flex-1 px-4 py-2.5 rounded-xl border text-xs outline-none transition-all ${darkMode ? 'bg-slate-950 border-slate-850 focus:border-violet-500 text-slate-200' : 'bg-slate-55 border-slate-202 focus:border-violet-400 text-slate-805'}`}
                />
                
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isTyping}
                  className="px-4 py-2.5 bg-violet-605 hover:bg-violet-500 text-white font-bold text-xs rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-md shadow-violet-500/10"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      )}

      {/* Full screen loader spinners for step shifts */}
      {(loadingQuestions || loadingAnalysis) && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex flex-col items-center justify-center gap-4 text-white">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-violet-500/20 border-t-violet-500 animate-spin" />
            <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-violet-405 animate-pulse" />
          </div>
          <div className="space-y-1 text-center">
            <p className="text-sm font-bold tracking-wide">
              {loadingQuestions ? 'Agent Scope Diagnostics...' : 'Generating Personal Roadmap & Insights...'}
            </p>
            <p className="text-xs text-slate-500">
              {loadingQuestions ? 'Calculating course syllabus...' : 'Mocking Gemini API callbacks...'}
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
