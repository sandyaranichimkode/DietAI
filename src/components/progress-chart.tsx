"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Area, AreaChart } from 'recharts';
import { TrendingUp } from 'lucide-react';

interface ProgressData {
  date: string;
  weight: number;
  bmi: number | null;
}

export default function ProgressChart({ data }: { data: ProgressData[] }) {
  if (data.length === 0) {
    return (
      <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <TrendingUp className="text-primary-500 w-6 h-6" /> Progress Analytics
        </h3>
        <div className="text-center p-12 text-slate-500 font-medium bg-slate-50 dark:bg-slate-800/20 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
          Update your vitals regularly to see your progress chart here!
        </div>
      </div>
    );
  }

  const chartData = data.map(d => ({
    date: d.date,
    weight: d.weight,
    bmi: d.bmi || 0
  })).reverse(); // Oldest first for chart

  return (
    <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
      <div className="absolute -right-8 -top-8 w-40 h-40 bg-primary-500/5 rounded-full blur-3xl"></div>
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="text-primary-500 w-6 h-6" /> Progress Analytics
          </h3>
          <p className="text-sm text-slate-500 font-medium mt-1">Your weight and BMI trend over time</p>
        </div>
        <div className="flex gap-4 text-xs font-bold">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-primary-500 rounded-full"></span> Weight (kg)</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-violet-500 rounded-full"></span> BMI</span>
        </div>
      </div>

      <div className="h-[280px] relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="bmiGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.5} />
            <XAxis 
              dataKey="date" 
              tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }} 
              axisLine={{ stroke: '#e2e8f0' }}
              tickLine={false}
            />
            <YAxis 
              tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }} 
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                background: 'white', 
                border: '1px solid #e2e8f0', 
                borderRadius: '16px', 
                boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                padding: '12px 16px',
                fontWeight: 700,
                fontSize: '13px'
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="weight" 
              stroke="#14b8a6" 
              strokeWidth={3}
              fill="url(#weightGradient)"
              dot={{ fill: '#14b8a6', strokeWidth: 2, r: 5, stroke: 'white' }}
              activeDot={{ r: 7, stroke: '#14b8a6', strokeWidth: 2 }}
            />
            <Area 
              type="monotone" 
              dataKey="bmi" 
              stroke="#8b5cf6" 
              strokeWidth={3}
              fill="url(#bmiGradient)"
              dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 5, stroke: 'white' }}
              activeDot={{ r: 7, stroke: '#8b5cf6', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
