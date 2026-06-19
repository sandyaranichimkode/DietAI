"use client";

import { useState, useEffect } from 'react';
import { Bell, Droplets, UtensilsCrossed, HeartPulse, Moon, X, Check } from 'lucide-react';

interface Reminder {
  id: string;
  icon: 'water' | 'meal' | 'vitals' | 'sleep';
  title: string;
  message: string;
  time: string;
  active: boolean;
}

const DEFAULT_REMINDERS: Reminder[] = [
  { id: '1', icon: 'water', title: '💧 Water Reminder', message: 'Time to drink a glass of water! Stay hydrated for better metabolism.', time: '09:00', active: true },
  { id: '2', icon: 'meal', title: '🥗 Breakfast Time', message: 'Don\'t skip breakfast! Eat protein-rich food within 30 min of waking.', time: '08:30', active: true },
  { id: '3', icon: 'water', title: '💧 Hydration Check', message: 'Have you had your 3rd glass of water? Keep sipping!', time: '11:00', active: true },
  { id: '4', icon: 'meal', title: '🍛 Lunch Reminder', message: 'Time for lunch! Follow your AI-generated diet plan for best results.', time: '13:00', active: true },
  { id: '5', icon: 'water', title: '💧 Afternoon Water', message: '5th glass! Hydration boosts brain function by 30%.', time: '15:00', active: true },
  { id: '6', icon: 'meal', title: '🍌 Snack Time', message: 'Healthy snack time! Try fruits, nuts, or yogurt.', time: '16:30', active: true },
  { id: '7', icon: 'vitals', title: '❤️ Vitals Check', message: 'Log your Blood Pressure & Heart Rate in the Vitals Tracker.', time: '17:00', active: true },
  { id: '8', icon: 'meal', title: '🍽️ Dinner Time', message: 'Dinner time! Eat light — avoid heavy carbs after 7 PM.', time: '19:30', active: true },
  { id: '9', icon: 'water', title: '💧 Evening Water', message: 'Last 2 glasses! Complete your 8-glass daily target.', time: '20:00', active: true },
  { id: '10', icon: 'sleep', title: '😴 Sleep Reminder', message: 'Wind down! 7-9 hours of sleep is crucial for recovery & weight management.', time: '22:00', active: true },
];

const iconMap = {
  water: <Droplets className="w-5 h-5 text-cyan-500" />,
  meal: <UtensilsCrossed className="w-5 h-5 text-amber-500" />,
  vitals: <HeartPulse className="w-5 h-5 text-red-500" />,
  sleep: <Moon className="w-5 h-5 text-indigo-500" />,
};

const bgMap = {
  water: 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-200 dark:border-cyan-800/40',
  meal: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800/40',
  vitals: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/40',
  sleep: 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800/40',
};

export default function HealthReminders() {
  const [reminders, setReminders] = useState(DEFAULT_REMINDERS);
  const [toast, setToast] = useState<Reminder | null>(null);
  const [notifPermission, setNotifPermission] = useState<string>('default');
  const [expanded, setExpanded] = useState(false);

  // Request notification permission
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotifPermission(Notification.permission);
    }
  }, []);

  const requestPermission = async () => {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
    }
  };

  // Check reminders every 30 seconds
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      reminders.forEach(r => {
        if (r.active && r.time === currentTime) {
          // Show toast
          setToast(r);
          
          // Send browser notification
          if (notifPermission === 'granted') {
            try {
              new Notification(r.title, {
                body: r.message,
                icon: '/favicon.ico',
                badge: '/favicon.ico',
              });
            } catch (e) { console.log('Notification error:', e); }
          }
          
          // Toast stays until user dismisses it manually (no auto-dismiss)
        }
      });
    };

    const interval = setInterval(checkReminders, 30000); // Check every 30s
    checkReminders(); // Check immediately on mount
    
    return () => clearInterval(interval);
  }, [reminders, notifPermission]);

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, active: !r.active } : r));
  };

  // Demo trigger - for showing in presentation
  const triggerDemo = () => {
    const randomIndex = Math.floor(Math.random() * reminders.length);
    const r = reminders[randomIndex];
    setToast(r);
    if (notifPermission === 'granted') {
      try {
        new Notification(r.title, { body: r.message, icon: '/favicon.ico' });
      } catch (e) {}
    }
    // Toast stays until user clicks X
  };

  // Get current/next reminder based on time
  const getCurrentReminder = () => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    const activeReminders = reminders.filter(r => r.active);
    // Find the current or most recent reminder
    let current = activeReminders[0];
    for (const r of activeReminders) {
      const [h, m] = r.time.split(':').map(Number);
      const reminderMinutes = h * 60 + m;
      if (reminderMinutes <= currentMinutes) {
        current = r;
      }
    }
    return current;
  };

  const currentReminder = getCurrentReminder();

  return (
    <>
      {/* PERMANENT Notification Banner - Always Visible at Top */}
      <div className="fixed top-0 left-0 right-0 z-[100]">
        {/* Main Alert Bar */}
        <div className={`py-3 px-6 flex items-center justify-center gap-3 text-sm font-bold shadow-lg ${
          currentReminder?.icon === 'water' ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white' :
          currentReminder?.icon === 'meal' ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white' :
          currentReminder?.icon === 'vitals' ? 'bg-gradient-to-r from-red-500 to-rose-500 text-white' :
          currentReminder?.icon === 'sleep' ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white' :
          'bg-gradient-to-r from-primary-500 to-teal-500 text-white'
        }`}>
          <Bell className="w-4 h-4 animate-bounce" />
          <span>{currentReminder?.title || '🔔 DietAI Reminders Active'}</span>
          <span className="opacity-80">—</span>
          <span className="font-medium opacity-90">{currentReminder?.message || 'Stay healthy!'}</span>
          <span className="ml-4 px-2 py-0.5 bg-white/20 rounded-md text-xs backdrop-blur-sm">{currentReminder?.time || 'Now'}</span>
        </div>
      </div>

      {/* Toast Popup when Test Alert is clicked */}
      {toast && (
        <div className="fixed top-16 right-6 z-[100] animate-fade-in-up max-w-sm">
          <div className={`p-5 rounded-2xl border-2 shadow-2xl backdrop-blur-xl ${bgMap[toast.icon]} flex items-start gap-4`}>
            <div className="mt-0.5 shrink-0">{iconMap[toast.icon]}</div>
            <div className="flex-1">
              <h4 className="font-black text-slate-900 dark:text-white text-sm">{toast.title}</h4>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{toast.message}</p>
            </div>
            <button onClick={() => setToast(null)} className="shrink-0 p-1 hover:bg-black/5 rounded-lg transition-colors">
              <X className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      )}

      {/* Reminders Panel */}
      <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-violet-500/5 rounded-full blur-3xl"></div>
        
        <div className="flex items-center justify-between mb-6 relative z-10">
          <div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Bell className="text-violet-500 w-6 h-6" /> Smart Health Reminders
            </h3>
            <p className="text-sm text-slate-500 font-medium mt-1">Automated daily notifications for a healthier routine</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={triggerDemo} 
              className="px-4 py-2 bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 font-bold text-xs rounded-xl border border-violet-200 dark:border-violet-800/50 hover:bg-violet-100 dark:hover:bg-violet-900/50 transition-colors"
            >
              Test Alert 🔔
            </button>
            {notifPermission !== 'granted' && (
              <button 
                onClick={requestPermission} 
                className="px-4 py-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-bold text-xs rounded-xl border border-primary-200 dark:border-primary-800/50 hover:bg-primary-100 transition-colors"
              >
                Enable Notifications
              </button>
            )}
            <button 
              onClick={() => setExpanded(!expanded)} 
              className="px-4 py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 transition-colors"
            >
              {expanded ? 'Collapse' : 'View All'}
            </button>
          </div>
        </div>

        {/* Quick Summary */}
        <div className="grid grid-cols-4 gap-3 mb-4 relative z-10">
          <div className="p-3 bg-cyan-50 dark:bg-cyan-900/20 rounded-xl text-center border border-cyan-100 dark:border-cyan-800/30">
            <Droplets className="w-5 h-5 text-cyan-500 mx-auto mb-1" />
            <span className="text-[10px] font-black text-cyan-600 dark:text-cyan-400 uppercase">Water</span>
            <span className="block text-lg font-black text-cyan-700 dark:text-cyan-300">{reminders.filter(r => r.icon === 'water' && r.active).length}</span>
          </div>
          <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl text-center border border-amber-100 dark:border-amber-800/30">
            <UtensilsCrossed className="w-5 h-5 text-amber-500 mx-auto mb-1" />
            <span className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase">Meals</span>
            <span className="block text-lg font-black text-amber-700 dark:text-amber-300">{reminders.filter(r => r.icon === 'meal' && r.active).length}</span>
          </div>
          <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl text-center border border-red-100 dark:border-red-800/30">
            <HeartPulse className="w-5 h-5 text-red-500 mx-auto mb-1" />
            <span className="text-[10px] font-black text-red-600 dark:text-red-400 uppercase">Vitals</span>
            <span className="block text-lg font-black text-red-700 dark:text-red-300">{reminders.filter(r => r.icon === 'vitals' && r.active).length}</span>
          </div>
          <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-center border border-indigo-100 dark:border-indigo-800/30">
            <Moon className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
            <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase">Sleep</span>
            <span className="block text-lg font-black text-indigo-700 dark:text-indigo-300">{reminders.filter(r => r.icon === 'sleep' && r.active).length}</span>
          </div>
        </div>

        {/* Full Reminders List (expandable) */}
        {expanded && (
          <div className="space-y-2 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar relative z-10 mt-4">
            {reminders.map(r => (
              <div 
                key={r.id} 
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${r.active ? bgMap[r.icon] : 'bg-slate-50 dark:bg-slate-800/30 border-slate-100 dark:border-slate-700/30 opacity-50'}`}
              >
                <div className="flex items-center gap-3">
                  {iconMap[r.icon]}
                  <div>
                    <h5 className="font-bold text-slate-900 dark:text-white text-sm">{r.title}</h5>
                    <p className="text-xs text-slate-500 font-medium">{r.message}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-black text-slate-400 bg-white dark:bg-slate-900 px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700">{r.time}</span>
                  <button 
                    onClick={() => toggleReminder(r.id)}
                    className={`w-10 h-6 rounded-full transition-all relative ${r.active ? 'bg-primary-500' : 'bg-slate-300 dark:bg-slate-600'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all shadow-sm ${r.active ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
