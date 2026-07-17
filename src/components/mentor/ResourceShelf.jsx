import React from 'react';
import { BookOpen, BookOpenCheck, ExternalLink, HelpCircle } from 'lucide-react';

export const ResourceShelf = ({ resources, darkMode }) => {
  return (
    <div className={`p-6 rounded-2xl border transition-colors shadow-sm ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-205' : 'bg-white border-slate-205 text-slate-800'}`}>
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-5 border-b pb-3.5 dark:border-slate-800/60">
        <BookOpenCheck className="w-5 h-5 text-violet-505 dark:text-violet-405" />
        <h3 className="text-xs font-bold uppercase tracking-wider">AI Material Recommended Shelf</h3>
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {resources.map((item, idx) => (
          <div 
            key={idx}
            className={`p-4 rounded-xl border flex flex-col justify-between gap-4 transition-colors ${darkMode ? 'bg-slate-950/30 border-slate-850' : 'bg-slate-50 border-slate-202 shadow-xs'}`}
          >
            <div>
              <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-full border ${darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-white border-slate-200 text-slate-500 shadow-sm'}`}>
                {item.category}
              </span>
              <h4 className="text-xs font-bold mt-2.5 font-display leading-tight">{item.title}</h4>
              <p className="text-[10px] text-slate-500 leading-relaxed mt-1">{item.desc}</p>
            </div>

            {/* Explaining why recommended section */}
            <div className={`p-2.5 rounded-lg text-[10px] leading-relaxed flex items-start gap-2 border transition-colors ${darkMode ? 'bg-slate-900/50 border-slate-850/60 text-slate-400' : 'bg-white border-slate-150 text-slate-505'}`}>
              <HelpCircle className="w-3.5 h-3.5 text-violet-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-violet-650 dark:text-violet-400 block leading-none mb-1">Mentor Reason:</span>
                Identification of this {item.category.toLowerCase()} facilitates modular learning, helping to resolve roadmap subtask dependencies quickly.
              </div>
            </div>

            {/* External route link */}
            <div className="flex justify-between items-center text-[10px] my-1">
              <a 
                href={item.url} 
                onClick={(e) => e.preventDefault()}
                className="inline-flex items-center gap-1 font-bold text-violet-605 dark:text-violet-405 hover:underline cursor-pointer"
              >
                <span>Browse Link</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
