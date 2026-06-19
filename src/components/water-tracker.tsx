"use client";

import { useState } from 'react';
import { Droplets, Plus, Minus } from 'lucide-react';
import { updateWaterIntake } from '@/app/dashboard/lifestyle/actions';

const TARGET_GLASSES = 8;

export default function WaterTracker({ initialGlasses }: { initialGlasses: number }) {
  const [glasses, setGlasses] = useState(initialGlasses);
  const [saving, setSaving] = useState(false);
  const percentage = Math.min((glasses / TARGET_GLASSES) * 100, 100);

  const update = async (newVal: number) => {
    const clamped = Math.max(0, Math.min(newVal, 15));
    setGlasses(clamped);
    setSaving(true);
    try {
      await updateWaterIntake(clamped);
    } catch (e) { console.log(e); }
    setSaving(false);
  };

  return (
    <div className="p-8 rounded-[2rem] bg-gradient-to-br from-cyan-500 to-blue-600 shadow-xl border border-cyan-400 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-20">
        <Droplets className="w-28 h-28" />
      </div>
      
      <h3 className="text-xl font-black mb-2 relative z-10 flex items-center gap-2">
        <Droplets className="w-6 h-6" /> Water Intake
      </h3>
      <p className="text-cyan-100 text-sm font-medium mb-6 relative z-10">Stay hydrated! Target: {TARGET_GLASSES} glasses/day</p>

      {/* Animated Water Bar */}
      <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-2xl h-16 overflow-hidden border border-white/20 mb-6">
        <div 
          className="h-full bg-gradient-to-r from-cyan-300 to-blue-300 rounded-2xl transition-all duration-700 ease-out flex items-center justify-end pr-4"
          style={{ width: `${Math.max(percentage, 8)}%` }}
        >
          <span className="text-blue-800 font-black text-lg drop-shadow-sm">{Math.round(percentage)}%</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => update(glasses - 1)} 
            disabled={saving || glasses <= 0}
            className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 flex items-center justify-center transition-all active:scale-90 disabled:opacity-30"
          >
            <Minus className="w-5 h-5" />
          </button>
          
          <div className="text-center">
            <span className="text-5xl font-black drop-shadow-lg">{glasses}</span>
            <span className="text-cyan-200 text-sm font-bold block">/ {TARGET_GLASSES} glasses</span>
          </div>
          
          <button 
            onClick={() => update(glasses + 1)} 
            disabled={saving}
            className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 flex items-center justify-center transition-all active:scale-90 disabled:opacity-30"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Water Glass Icons */}
        <div className="flex gap-1 flex-wrap max-w-[120px]">
          {Array.from({ length: TARGET_GLASSES }).map((_, i) => (
            <div key={i} className={`w-5 h-7 rounded-b-md border-2 transition-all duration-300 ${i < glasses ? 'bg-white border-white shadow-[0_0_8px_rgba(255,255,255,0.4)]' : 'bg-transparent border-white/30'}`} />
          ))}
        </div>
      </div>

      {glasses >= TARGET_GLASSES && (
        <div className="mt-4 p-3 bg-white/10 backdrop-blur-sm rounded-xl text-center relative z-10 border border-white/20">
          <span className="font-black text-lg">🎉 Daily Goal Achieved!</span>
        </div>
      )}
    </div>
  )
}
