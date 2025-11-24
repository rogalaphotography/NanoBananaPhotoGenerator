import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 sm:px-8 border-b border-white/10 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-banana-400 to-banana-600 flex items-center justify-center shadow-lg shadow-banana-500/20">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-6 h-6 text-white"
            >
              <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436-3.118 2.428-7.18 3.559-11.235 3.013l.024.16a2.25 2.25 0 01-4.083 1.558l-1.07-2.323a.75.75 0 01.21-1.01l2.324-1.07a2.25 2.25 0 011.558 4.083l-.16-.024c.546 4.055-1.666 8.117-4.094 11.235zM3.75 16.5a.75.75 0 00.75.75c.985 0 1.944-.1 2.868-.288l.685 1.486a.75.75 0 001.231-.47l.068-.787c.18.06.362.118.545.174a.75.75 0 00.865-1.164 19.577 19.577 0 01-5.186-2.396.75.75 0 00-1.165.865c.536.722 1.135 1.391 1.789 1.996l-.787.067a.75.75 0 00-.47 1.231l1.486.685A20.385 20.385 0 013.75 16.5z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">NanoBanana <span className="text-banana-400">Studio</span></h1>
            <p className="text-xs text-slate-400">Powered by Gemini 2.5 Flash</p>
          </div>
        </div>
        <div className="hidden md:block">
           <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-medium text-banana-300">
             v1.0.0
           </span>
        </div>
      </div>
    </header>
  );
};