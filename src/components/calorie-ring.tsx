"use client";

import { Flame } from 'lucide-react';

interface CalorieRingProps {
  consumed: number;
  target: number;
}

export default function CalorieRing({ consumed, target }: CalorieRingProps) {
  const percentage = Math.min(Math.round((consumed / target) * 100), 100);
  const remaining = Math.max(target - consumed, 0);
  const circumference = 2 * Math.PI * 70; // radius = 70
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  const isOver = consumed > target;
  const ringColor = isOver ? '#ef4444' : percentage > 80 ? '#f59e0b' : '#10b981';

  return (
    <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center justify-center relative overflow-hidden group hover:border-slate-200 transition-colors">
      <div className="absolute -right-8 -top-8 w-40 h-40 bg-amber-500/5 rounded-full blur-3xl group-hover:bg-amber-500/10 transition-colors"></div>
      
      <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6 flex items-center gap-2 relative z-10">
        <Flame className="w-5 h-5 text-amber-500" /> Calorie Budget
      </h3>
      
      {/* SVG Ring */}
      <div className="relative w-44 h-44 mb-6">
        <svg className="transform -rotate-90 w-44 h-44" viewBox="0 0 160 160">
          {/* Background Ring */}
          <circle
            cx="80" cy="80" r="70"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-slate-100 dark:text-slate-800"
          />
          {/* Progress Ring */}
          <circle
            cx="80" cy="80" r="70"
            fill="none"
            stroke={ringColor}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
            style={{ filter: `drop-shadow(0 0 6px ${ringColor}40)` }}
          />
        </svg>
        
        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-slate-900 dark:text-white">{consumed}</span>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">of {target} kcal</span>
        </div>
      </div>
      
      {/* Stats Row */}
      <div className="flex gap-6 text-center relative z-10 w-full">
        <div className="flex-1 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl">
          <span className="block text-lg font-black text-emerald-600 dark:text-emerald-400">{consumed}</span>
          <span className="text-[10px] font-black text-emerald-400/80 uppercase">Consumed</span>
        </div>
        <div className="flex-1 p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl">
          <span className={`block text-lg font-black ${isOver ? 'text-red-500' : 'text-slate-900 dark:text-white'}`}>
            {isOver ? '+' : ''}{isOver ? consumed - target : remaining}
          </span>
          <span className="text-[10px] font-black text-slate-400 uppercase">{isOver ? 'Over' : 'Remaining'}</span>
        </div>
        <div className="flex-1 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-2xl">
          <span className="block text-lg font-black text-amber-600 dark:text-amber-400">{percentage}%</span>
          <span className="text-[10px] font-black text-amber-400/80 uppercase">Used</span>
        </div>
      </div>
    </div>
  )
}
