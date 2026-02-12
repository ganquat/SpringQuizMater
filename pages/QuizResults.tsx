import React from 'react';

const QuizResults: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between border-b border-border-light dark:border-border-dark bg-white dark:bg-surface-dark sticky top-0 z-10">
        <button className="p-2 -ml-2 text-secondary dark:text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-secondary dark:text-white">Quiz Results</h1>
        <button className="p-2 -mr-2 text-gray-400 hover:text-forest dark:hover:text-primary">
          <span className="material-symbols-outlined">share</span>
        </button>
      </header>

      <main className="flex-1 p-6 flex flex-col gap-6 max-w-md mx-auto w-full">
        {/* Score Card */}
        <div className="bg-white dark:bg-surface-dark rounded-2xl border border-border-light dark:border-border-dark shadow-sm p-8 flex flex-col items-center">
          <h2 className="text-sm font-semibold text-secondary dark:text-white mb-6">Math 101: Mid-Term</h2>

          <div className="relative w-48 h-48 mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-gray-100 dark:text-gray-800"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                strokeDasharray={552.9} // 2 * pi * 88
                strokeDashoffset={552.9 * (1 - 0.76)} // 76% progress
                strokeLinecap="round"
                className="text-primary transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-secondary dark:text-white tracking-tighter">76</span>
              <span className="text-[10px] uppercase font-bold text-gray-400 mt-1 tracking-widest">Out of 100</span>
            </div>
          </div>

          <h3 className="text-xl font-bold text-forest dark:text-primary mb-2">Great job!</h3>
          <p className="text-sm text-gray-500 text-center leading-relaxed max-w-[260px]">
            You've successfully passed the quiz with a score above 70%. Keep it up!
          </p>
        </div>

        {/* Topic Performance */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold text-secondary dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">bar_chart</span>
            Topic Performance
          </h4>
          
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-4 space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-bold text-secondary dark:text-white">Algebra</span>
                <span className="text-[10px] font-bold text-forest dark:text-primary">85%</span>
              </div>
              <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-forest dark:bg-primary rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-[10px] text-gray-400 mt-1.5">17/20 Correct Answers</p>
            </div>
            
            <div className="pt-4 border-t border-gray-50 dark:border-gray-800">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-bold text-secondary dark:text-white">Geometry</span>
                <span className="text-[10px] font-bold text-yellow-500">62%</span>
              </div>
              <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-400 rounded-full" style={{ width: '62%' }}></div>
              </div>
              <p className="text-[10px] text-gray-400 mt-1.5">12/20 Correct Answers</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3 mt-4">
          <button className="w-full py-3.5 bg-primary hover:bg-primary-dark text-secondary font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[20px]">download</span>
            Download Certificate
          </button>
          <button className="w-full py-3.5 bg-white dark:bg-surface-dark border border-secondary dark:border-gray-500 text-secondary dark:text-white font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[20px]">refresh</span>
            Retake Quiz
          </button>
        </div>
      </main>
    </div>
  );
};

export default QuizResults;