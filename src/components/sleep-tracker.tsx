"use client";

import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { updateSleepHours } from '@/app/dashboard/lifestyle/actions';

export default function SleepTracker({ initialHours }: { initialHours: number | null }) {
  const [hours, setHours] = useState(initialHours || 7);
  const [saving, setSaving] = useState(false);

  const quality = hours >= 7 && hours <= 9 ? 'Optimal' : hours < 6 ? 'Critical' : hours < 7 ? 'Needs Improvement' : 'Excessive';
  const qualityColor = quality === 'Optimal' ? 'text-emerald-400' : quality === 'Critical' ? 'text-red-400' : 'text-amber-400';

  const save = async (val: number) => {
    setHours(val);
    setSaving(true);
    try {
      await updateSleepHours(val);
    } catch(e) { console.log(e); }
    setSaving(false);
  };

  return (
    <div className="p-8 rounded-[2rem] bg-gradient-to-br from-indigo-900 to-purple-900 shadow-xl border border-indigo-700 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-20">
        <Moon className="w-24 h-24" />
      </div>
      
      <h3 className="text-xl font-black mb-2 relative z-10 flex items-center gap-2">
        <Moon className="w-6 h-6 text-indigo-300" /> Sleep Tracker
      </h3>
      <p className="text-indigo-300 text-sm font-medium mb-6 relative z-10">Recommended: 7-9 hours/night</p>

      <div className="relative z-10 flex items-center justify-center gap-8 mb-6">
        <input 
          type="range" 
          min="3" 
          max="12" 
          step="0.5" 
          value={hours} 
          onChange={(e) => save(parseFloat(e.target.value))}
          className="w-full h-3 rounded-full appearance-none cursor-pointer accent-indigo-400"
          style={{
            background: `linear-gradient(to right, #818cf8 ${((hours - 3) / 9) * 100}%, rgba(255,255,255,0.1) ${((hours - 3) / 9) * 100}%)`
          }}
        />
      </div>

      <div className="flex items-center justify-between relative z-10">
        <div>
          <span className="text-4xl font-black drop-shadow-lg">{hours}</span>
          <span className="text-indigo-300 text-sm font-bold ml-2">hours</span>
        </div>
        <div className="text-right">
          <span className={`text-sm font-black ${qualityColor} block`}>{quality}</span>
          <span className="text-indigo-400 text-[10px] uppercase font-black tracking-widest">Sleep Quality</span>
        </div>
      </div>

      {/* Sleep Phase Visualization */}
      <div className="flex gap-1 mt-4 relative z-10">
        {Array.from({ length: 12 }).map((_, i) => (
          <div 
            key={i} 
            className={`flex-1 h-2 rounded-full transition-all duration-300 ${
              i < Math.floor(hours) 
                ? i < 2 ? 'bg-sky-400' : i < 5 ? 'bg-indigo-400' : i < 7 ? 'bg-purple-400' : 'bg-violet-400'
                : 'bg-white/10'
            }`}
          />
        ))}
      </div>
      <div className="flex justify-between mt-1 text-[9px] font-bold text-indigo-400 uppercase tracking-wider relative z-10">
        <span>Light</span>
        <span>Deep</span>
        <span>REM</span>
      </div>
    </div>
  )
}
