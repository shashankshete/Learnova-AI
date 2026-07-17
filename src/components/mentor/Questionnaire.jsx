import React, { useState } from 'react';
import { Compass, HelpCircle, ArrowRight, ArrowLeft } from 'lucide-react';

export const Questionnaire = ({ questions, onSubmit, onBack, darkMode }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQuestion = questions[currentIdx];

  const handleSelectOption = (value) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  const handleNext = () => {
    if (!answers[currentQuestion.id]) return; // Must select an option
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      onSubmit(answers);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    } else {
      onBack();
    }
  };

  const selectedValue = answers[currentQuestion.id];
  const progressPercent = Math.round(((currentIdx + 1) / questions.length) * 100);

  return (
    <div className={`p-6 sm:p-8 rounded-2xl border transition-all shadow-xl max-w-xl mx-auto w-full ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-205 text-slate-850'}`}>
      
      {/* Questionnaire Progress Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-violet-500 animate-spin-slow" />
          <span className="text-[10px] uppercase font-bold tracking-widest text-violet-505 dark:text-violet-400">
            Assessment interview: Step {currentIdx + 1} of {questions.length}
          </span>
        </div>
        <span className="text-xs font-mono font-bold text-slate-500">{progressPercent}%</span>
      </div>

      <div className={`w-full h-1 rounded-full mb-6 overflow-hidden ${darkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
        <div 
          className="h-full bg-violet-650 rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Main question visual card */}
      <div className="space-y-6">
        <div className="flex items-start gap-3">
          <HelpCircle className="w-5 h-5 text-violet-500 shrink-0 mt-0.5" />
          <h3 className={`text-base sm:text-lg font-bold font-display ${darkMode ? 'text-slate-100' : 'text-slate-900'}`}>
            {currentQuestion.question}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedValue === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectOption(opt.value)}
                className={`
                  p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col gap-1 w-full
                  hover:scale-[1.01]
                  ${isSelected
                    ? (darkMode ? 'border-violet-500 bg-violet-600/10 text-violet-300 font-bold' : 'border-violet-300 bg-violet-50/50 text-violet-750 font-bold')
                    : (darkMode ? 'border-slate-800 bg-slate-950/40 hover:bg-slate-900 text-slate-400 hover:text-slate-200' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-650 hover:text-slate-800')}
                `}
              >
                <span className="text-sm font-bold">{opt.label}</span>
                <span className="text-xs text-slate-500 leading-tight font-medium">{opt.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Questionnaire actions */}
      <div className={`flex justify-between items-center mt-8 pt-4 border-t ${darkMode ? 'border-slate-800' : 'border-slate-150'}`}>
        <button
          type="button"
          onClick={handlePrev}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${darkMode ? 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-950/40' : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={!selectedValue}
          className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedValue ? 'bg-violet-605 text-white hover:bg-violet-500 hover:shadow-violet-500/25 shadow-md' : 'bg-slate-100 dark:bg-slate-950 border border-transparent text-slate-450 dark:text-slate-700 cursor-not-allowed opacity-50'}`}
        >
          <span>{currentIdx < questions.length - 1 ? 'Continue' : 'Compile Roadmap'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
