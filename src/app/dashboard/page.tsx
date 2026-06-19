import { createClient } from '@/utils/supabase/server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Sparkles, TrendingDown, TrendingUp, Scissors, HeartPulse, ImageIcon, UploadCloud, Activity, ScanLine, Dumbbell, Droplets, Moon } from 'lucide-react'
import { getClaudeDietAnalysis, getAIWorkoutPlan } from '@/lib/claudeClient'
import { updateVitals, analyzePhoto } from '@/app/dashboard/profile/actions'
import { generateWeightPrediction } from '@/lib/mlPredictions'
import FoodScanner from '@/components/food-scanner'
import WaterTracker from '@/components/water-tracker'
import CalorieRing from '@/components/calorie-ring'
import SleepTracker from '@/components/sleep-tracker'
import PDFReport from '@/components/pdf-report'
import AIChatbot from '@/components/ai-chatbot'
import ProgressChart from '@/components/progress-chart'
import HealthReminders from '@/components/health-reminders'

export default async function DashboardPage(props: { searchParams?: Promise<{ visionTip?: string }> }) {
  const searchParams = await props.searchParams;
  const visionTip = searchParams?.visionTip;
  const supabase = await createClient()

  // Authenticate Request
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) {
    redirect('/login')
  }

  // Fetch Database Profile + Meals & Logs
  const profile = await prisma.profile.findUnique({
    where: { userId: user.id },
    include: { 
       meals: true,
       progressLogs: { orderBy: { createdAt: 'desc' } },
       consumedFoods: { orderBy: { createdAt: 'desc' } }
    }
  })

  // Body Category Logic
  let bodyCategory = 'Unknown'
  if (profile?.bmi) {
    if (profile.bmi < 18.5) bodyCategory = 'Underweight'
    else if (profile.bmi < 25) bodyCategory = 'Normal / Healthy'
    else if (profile.bmi < 30) bodyCategory = 'Overweight'
    else bodyCategory = 'Obese'
  }

  // AI & ML Execution
  let aiInsight = ''
  let predictions: {week: string, weight: number}[] = []
  let workoutPlan: string[] = []
  
  if (profile) {
     aiInsight = await getClaudeDietAnalysis(profile, profile.meals)
     predictions = generateWeightPrediction(profile.weight, profile.goal)
     workoutPlan = await getAIWorkoutPlan(profile)
  }

  // Calculate consumed calories from food diary
  const totalConsumed = profile?.consumedFoods?.reduce((sum: number, f: any) => sum + f.calories, 0) || 0

  return (
    <div className="max-w-5xl mx-auto space-y-8 pt-12">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Overview</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Welcome back, {user.email?.split('@')[0]}! Here's your vital snapshot.</p>
        </div>
        {profile && (
          <PDFReport data={{
            email: user.email || '',
            age: profile.age,
            weight: profile.weight,
            height: profile.height,
            bmi: profile.bmi,
            calories: profile.calories,
            goal: profile.goal,
            dietPreference: profile.dietPreference,
            bodyShape: profile.bodyShape,
            systolic: profile.systolic,
            diastolic: profile.diastolic,
            heartRate: profile.heartRate,
            meals: profile.meals,
            progressLogs: profile.progressLogs,
            waterGlasses: profile.waterGlasses,
            sleepHours: profile.sleepHours
          }} />
        )}
      </div>

      {!profile ? (
        <div className="py-16 px-8 rounded-[2.5rem] border-2 border-dashed border-primary-500/30 bg-primary-50 dark:bg-primary-900/10 text-center flex flex-col items-center justify-center space-y-6">
          <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-lg shadow-black/5">
            <span className="text-4xl">🥗</span>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Profile Setup Required</h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto font-medium">We need your physical metrics like Height, Weight, and Age to calculate incredibly accurate diet plans.</p>
          </div>
          <Link href="/dashboard/profile/setup" className="px-10 py-4 bg-primary-500 text-white rounded-2xl font-bold text-lg hover:bg-primary-600 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary-500/20">
            Complete Profile Now
          </Link>
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-4 mb-8">
            <div className="p-6 rounded-[2rem] bg-white dark:bg-slate-900 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 relative overflow-hidden group hover:border-slate-200 transition-colors">
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl group-hover:bg-primary-500/20 transition-colors"></div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-widest">Current Target</h3>
              <p className="text-3xl font-black text-slate-900 dark:text-white capitalize tracking-tight">{profile.goal.replace('_', ' ')}</p>
            </div>
            
            <div className="p-6 rounded-[2rem] bg-white dark:bg-slate-900 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 relative overflow-hidden group hover:border-slate-200 transition-colors">
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-colors"></div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-widest">Daily Calories</h3>
              <p className="text-4xl font-black text-amber-500 tracking-tight drop-shadow-sm">{profile.calories} <span className="text-sm font-bold text-slate-400">kcal</span></p>
            </div>
            
            <div className="p-6 rounded-[2rem] bg-white dark:bg-slate-900 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 relative overflow-hidden group hover:border-slate-200 transition-colors">
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors"></div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-widest">Body Mass Index</h3>
              <p className="text-4xl font-black text-blue-500 tracking-tight drop-shadow-sm mb-1">{profile.bmi}</p>
              <span className="text-xs font-bold text-slate-500">{bodyCategory}</span>
            </div>

            <div className="p-6 rounded-[2rem] bg-white dark:bg-slate-900 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 dark:border-slate-800 relative overflow-hidden group hover:border-slate-200 transition-colors">
              <div className="absolute -right-4 -top-4 w-32 h-32 bg-pink-500/10 rounded-full blur-3xl group-hover:bg-pink-500/20 transition-colors"></div>
              <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-widest flex items-center gap-1"><Scissors className="w-3 h-3"/> Body Shape</h3>
              {profile.bodyShape ? (
                 <p className="text-2xl font-black text-pink-500 tracking-tight drop-shadow-sm mt-2">{profile.bodyShape}</p>
              ) : (
                 <p className="text-sm font-bold text-slate-400 mt-2">Metrics not provided</p>
              )}
            </div>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            {/* AI Insight Component */}
            <div className="p-8 rounded-[2rem] bg-gradient-to-br from-primary-600 via-teal-600 to-cyan-700 shadow-xl border border-primary-400/50 text-white relative overflow-hidden glow-teal">
               <div className="absolute top-0 right-0 p-6 opacity-20">
                 <Sparkles className="w-24 h-24" />
               </div>
               <h3 className="text-xl font-bold mb-4 flex items-center gap-2 drop-shadow-sm">
                 <Sparkles className="w-5 h-5 text-teal-200" />
                 Smart Output by Gemini AI
               </h3>
               <p className="text-indigo-50 font-medium leading-relaxed text-lg drop-shadow-sm">"{aiInsight}"</p>
            </div>

            {/* ML Prediction Component */}
            <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-between">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">Predictive Matrix</h3>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400">ML Extrapolated Weight Target</p>
                </div>
                <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl">
                  {profile.goal === 'WEIGHT_LOSS' ? <TrendingDown className="w-6 h-6 text-primary-500" /> : <TrendingUp className="w-6 h-6 text-amber-500" />}
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 h-32 items-end">
                 {predictions.map((p, i) => {
                    const minWeight = Math.min(...predictions.map(pred => pred.weight)) - 2;
                    const maxWeight = Math.max(...predictions.map(pred => pred.weight)) + 2;
                    const heightPercent = Math.max((p.weight - minWeight) / (maxWeight - minWeight) * 100, 20);
                    return (
                      <div key={i} className="flex flex-col justify-end items-center h-full group">
                         <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">{p.weight} kg</div>
                         <div className="w-full bg-gradient-to-t from-primary-400 to-primary-500 dark:from-primary-700 dark:to-primary-500 rounded-t-xl transition-all duration-500" style={{ height: `${heightPercent}%` }}></div>
                         <span className="text-xs font-bold text-slate-400 mt-2">{p.week}</span>
                      </div>
                    )
                 })}
              </div>
            </div>
          </div>

          {/* Lifestyle Trackers Row: Water + Sleep + Calorie Ring */}
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <WaterTracker initialGlasses={profile.waterGlasses} />
            <SleepTracker initialHours={profile.sleepHours} />
            <CalorieRing consumed={totalConsumed} target={profile.calories || 2000} />
          </div>

          {/* AI Workout Plan */}
          <div className="mb-8 p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-40 h-40 bg-orange-500/5 rounded-full blur-3xl"></div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3 relative z-10">
              <Dumbbell className="text-orange-500 w-7 h-7" /> AI Workout Plan
              <span className="ml-auto px-3 py-1 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-lg text-xs font-bold border border-orange-100 dark:border-orange-900/50">
                {profile.goal.replace('_', ' ')}
              </span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
              {workoutPlan.map((exercise, i) => (
                <div key={i} className="p-5 bg-gradient-to-br from-slate-50 to-orange-50/30 dark:from-slate-800/50 dark:to-orange-900/10 rounded-[1.5rem] border border-slate-100 dark:border-slate-700/50 hover:border-orange-300 dark:hover:border-orange-700/50 transition-colors group text-center">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                    <span className="font-black text-sm">{i + 1}</span>
                  </div>
                  <p className="font-bold text-slate-700 dark:text-slate-300 text-sm leading-snug">{exercise}</p>
                </div>
              ))}
            </div>
          </div>

           {/* Food Scanner & Tracking Diary - MOVED UP */}
           <div className="grid gap-6 md:grid-cols-2 mb-8 items-start">
             <div>
                <div className="mb-6">
                  <h2 className="text-3xl font-black tracking-tight drop-shadow-sm flex items-center gap-3"><ScanLine className="text-emerald-500 w-8 h-8"/> Food Tracker Scanner</h2>
                  <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">Scan packaged foods, photos, or search our global database.</p>
                </div>
                <FoodScanner />
             </div>

             <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] h-full">
                <h3 className="text-2xl font-black tracking-tight drop-shadow-sm mb-6">Today's Food Diary</h3>
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                   {profile.consumedFoods && profile.consumedFoods.length > 0 ? profile.consumedFoods.map((food) => (
                      <div key={food.id} className="p-5 border border-slate-100 dark:border-slate-700/50 rounded-[1.5rem] bg-slate-50/50 dark:bg-slate-800/20 flex justify-between items-center group hover:border-emerald-500/50 transition-colors">
                        <div>
                           <h4 className="font-black text-slate-900 dark:text-white text-lg capitalize mb-1">{food.name}</h4>
                           <div className="flex gap-4 text-xs font-bold">
                              <span className="text-blue-500">P: {food.protein}g</span>
                              <span className="text-emerald-500">C: {food.carbs}g</span>
                              <span className="text-amber-500">F: {food.fats}g</span>
                           </div>
                           <span className="text-[10px] text-slate-400 font-black uppercase mt-2 block tracking-widest">{food.source.replace('_', ' ')} • {food.createdAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                        <div className="text-right">
                           <span className="block text-2xl font-black text-slate-900 dark:text-white">{food.calories}</span>
                           <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Kcal</span>
                        </div>
                      </div>
                   )) : (
                      <div className="text-center p-12 text-slate-500 font-medium">No food tracked yet today. Use the scanner to start logging!</div>
                   )}
                </div>
             </div>
           </div>

          <div className="grid gap-6 md:grid-cols-2 mb-8">
            {/* Vitals Maintainer Tracker */}
            <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden group hover:border-red-200 transition-colors">
               <div className="absolute -right-4 -top-4 w-32 h-32 bg-red-500/5 rounded-full blur-3xl group-hover:bg-red-500/10 transition-colors"></div>
               <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-2"><HeartPulse className="text-red-500 w-6 h-6"/> Daily Vitals Tracker</h3>
               
               <form action={updateVitals} className="space-y-6 relative z-10">
                 <div className="grid grid-cols-2 gap-6">
                   <div>
                     <label className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide block">Blood Pressure (mmHg)</label>
                     <div className="flex items-center gap-2">
                       <input name="systolic" type="number" defaultValue={profile.systolic || ''} placeholder="120" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl font-bold dark:text-white focus:border-red-500 outline-none transition-colors" />
                       <span className="text-slate-400 font-black text-xl">/</span>
                       <input name="diastolic" type="number" defaultValue={profile.diastolic || ''} placeholder="80" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl font-bold dark:text-white focus:border-red-500 outline-none transition-colors" />
                     </div>
                   </div>
                   <div>
                     <label className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wide block">Heart Rate (BPM)</label>
                     <input name="heartRate" type="number" defaultValue={profile.heartRate || ''} placeholder="72" className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-2xl font-bold dark:text-white focus:border-red-500 outline-none transition-colors" />
                   </div>
                 </div>
                 <button type="submit" className="w-full py-4 bg-red-50 hover:bg-red-100 text-red-600 font-black rounded-2xl transition-colors active:scale-[0.98]">Update Secure Vitals</button>
               </form>
            </div>
            
            {/* Vision AI Snapshot - Active */}
            <div className="p-8 rounded-[2rem] bg-gradient-to-br from-teal-500 to-emerald-600 shadow-xl border border-teal-400 text-white relative overflow-hidden flex flex-col justify-center text-center group">
                <div className="absolute top-0 right-0 p-8 opacity-20"><ImageIcon className="w-32 h-32" /></div>
                
                <h3 className="text-2xl font-black mb-2 relative z-10 drop-shadow-sm flex items-center justify-center gap-2"><Sparkles className="w-6 h-6"/> Vision Diagnostics</h3>
                <p className="text-teal-50 font-medium mb-6 relative z-10">Upload a photo of your meal or your body setup to get instant Claude AI health tips.</p>
                
                {visionTip && (
                   <div className="mb-6 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 relative z-10 text-left">
                     <p className="text-sm font-bold text-teal-100 mb-1">AI Diagnostic Result:</p>
                     <p className="font-medium text-white text-lg leading-snug">"{visionTip}"</p>
                   </div>
                )}

                <form action={analyzePhoto} className="space-y-4 relative z-10 w-full">
                  <div className="bg-white/10 hover:bg-white/20 border border-white/30 border-dashed rounded-2xl transition-colors relative">
                    <input name="photo" type="file" accept="image/*" required className="w-full h-full absolute inset-0 opacity-0 cursor-pointer z-20" />
                    <div className="p-4 flex items-center justify-center gap-2 font-bold select-none z-10">
                       <UploadCloud className="w-5 h-5" /> Tap to Select Photo
                    </div>
                  </div>
                  <button type="submit" className="w-full py-4 bg-white text-teal-700 hover:bg-teal-50 shadow-lg font-black rounded-2xl transition-all active:scale-[0.98]">
                     Analyze with Claude AI
                  </button>
                </form>
            </div>
          </div>
          
          {/* Medical Oversight & Progress Tracking Console */}
          <div className="mb-8 p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
            <div className="flex items-center justify-between mb-8 pb-8 border-b border-dashed border-slate-200 dark:border-slate-800">
               <div>
                 <h2 className="text-3xl font-black tracking-tight drop-shadow-sm flex items-center gap-3 text-slate-900 dark:text-white"><Activity className="text-primary-500 w-8 h-8"/> Health Oversight Console</h2>
                 <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">AI Automated Medical Constraints & Tracking Log</p>
               </div>
               <div className="flex flex-col items-end">
                 <span className="text-xs uppercase tracking-widest font-black text-slate-400 mb-2">Current System Flag</span>
                 <span className={`px-5 py-2 text-sm font-black rounded-xl border-2 ${profile.progressLogs?.[0]?.healthFlag?.includes('Optimal') ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800/40 animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.2)]'}`}>
                   {profile.progressLogs?.[0]?.healthFlag || 'No Diagnostics Logged'}
                 </span>
               </div>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {profile.progressLogs && profile.progressLogs.length > 0 ? (
                 profile.progressLogs.map((log) => (
                   <div key={log.id} className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/40 p-5 rounded-[1.5rem] border border-slate-100 dark:border-slate-700/50 hover:border-slate-300 transition-colors">
                     <div className="flex flex-col gap-1">
                       <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{log.createdAt.toLocaleDateString()} at {log.createdAt.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                       <span className="text-xl font-black text-slate-800 dark:text-slate-200">{log.weight} <span className="text-sm">kg</span> <span className="text-slate-300 mx-2">•</span> BMI {log.bmi}</span>
                     </div>
                     <div className="flex flex-wrap gap-6 items-center">
                        <div className="text-center">
                           <span className="block text-2xl font-black text-red-500 drop-shadow-sm">{log.systolic || '-'}<span className="text-slate-300 dark:text-slate-600 text-lg">/</span>{log.diastolic || '-'}</span>
                           <span className="text-[9px] uppercase tracking-widest font-black text-red-400">BP (mmHg)</span>
                        </div>
                        <div className="text-center border-l-2 pl-6 border-slate-200 dark:border-slate-700/50">
                           <span className="block text-2xl font-black text-rose-500 drop-shadow-sm flex items-center justify-center gap-1"><HeartPulse className="w-4 h-4"/>{log.heartRate || '-'}</span>
                           <span className="text-[9px] uppercase tracking-widest font-black text-rose-400">BPM</span>
                        </div>
                        <div className="text-center border-l-2 pl-6 border-slate-200 dark:border-slate-700/50 min-w-[120px]">
                           <span className="block text-sm mt-1 font-black text-slate-700 dark:text-slate-300">{log.healthFlag?.split(' ')[0]}</span>
                           <span className="text-[9px] uppercase tracking-widest font-black text-slate-400">Diag Flag</span>
                        </div>
                     </div>
                   </div>
                 ))
              ) : (
                 <div className="p-12 text-center text-slate-500 font-medium bg-slate-50 dark:bg-slate-800/20 rounded-[1.5rem] border border-dashed border-slate-200 dark:border-slate-700">
                    Submit your first Secure Vitals update above to generate your dynamic Medical Oversight timeline!
                 </div>
              )}
            </div>
          </div>
          
          <div className="p-10 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
             <div className="flex items-center justify-between mb-8">
               <h2 className="text-3xl font-black tracking-tight drop-shadow-sm">Your Daily Diet Plan</h2>
               <div className="flex gap-2">
                 <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                   {profile.dietPreference.replace('_', ' ')}
                 </span>
                 {profile.allergies.length > 0 && (
                   <span className="px-3 py-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-xs font-bold border border-red-100 dark:border-red-900/50">
                     {profile.allergies.join(', ')} Free
                   </span>
                 )}
               </div>
             </div>

             <div className="space-y-6">
                {profile.meals.length > 0 ? profile.meals.map((meal) => (
                  <div key={meal.id} className="flex flex-col md:flex-row items-center justify-between p-6 bg-slate-50/50 dark:bg-slate-800/20 rounded-[1.5rem] border border-slate-100 dark:border-slate-800/60 group hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 transition-all">
                    <div className="flex items-center gap-6 w-full md:w-auto">
                      <div className="w-20 h-20 rounded-[1.25rem] overflow-hidden shrink-0 shadow-md relative">
                        {meal.imageUrl && <img src={meal.imageUrl} alt={meal.name} className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" />}
                        <div className="absolute inset-0 bg-slate-900/5"></div>
                      </div>
                      <div>
                        <span className="text-xs font-black text-primary-500 uppercase tracking-widest mb-1 block">{meal.type}</span>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{meal.name}</h4>
                      </div>
                    </div>
                    <div className="flex justify-between items-center gap-6 mt-6 md:mt-0 w-full md:w-auto md:justify-end">
                       <div className="text-center bg-white dark:bg-slate-900 px-4 py-2 rounded-2xl shadow-sm border border-slate-200/50 dark:border-slate-700/50">
                         <span className="block text-2xl font-black text-slate-900 dark:text-white drop-shadow-sm">{meal.calories}</span>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Kcal</span>
                       </div>
                       
                       <div className="flex gap-2">
                         <div className="text-center px-4 py-2 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/40">
                           <span className="block text-base font-black text-blue-600 dark:text-blue-400">{meal.protein}g</span>
                           <span className="text-[10px] font-black text-blue-400/80 uppercase tracking-wider">Protein</span>
                         </div>
                         <div className="text-center px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800/40">
                           <span className="block text-base font-black text-emerald-600 dark:text-emerald-400">{meal.carbs}g</span>
                           <span className="text-[10px] font-black text-emerald-400/80 uppercase tracking-wider">Carbs</span>
                         </div>
                         <div className="text-center px-4 py-2 bg-amber-50 dark:bg-amber-900/20 rounded-2xl border border-amber-100 dark:border-amber-800/40">
                           <span className="block text-base font-black text-amber-600 dark:text-amber-400">{meal.fats}g</span>
                           <span className="text-[10px] font-black text-amber-400/80 uppercase tracking-wider">Fats</span>
                         </div>
                       </div>
                    </div>
                  </div>
                )) : (
                  <div className="text-center p-12">
                    <p className="text-slate-500 font-medium">Generating your plan...</p>
                  </div>
                 )}
              </div>
           </div>
          {/* Smart Health Reminders */}
          <div className="mb-8">
            <HealthReminders />
          </div>

          {/* Progress Analytics Chart */}
          <div className="mb-8">
            <ProgressChart data={profile.progressLogs.map((l) => ({
              date: l.createdAt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
              weight: l.weight,
              bmi: l.bmi
            }))} />
          </div>

          {/* AI Health Chatbot */}
          <AIChatbot profileSummary={`Goal: ${profile.goal}, Weight: ${profile.weight}kg, BMI: ${profile.bmi}, Calories: ${profile.calories}kcal, Diet: ${profile.dietPreference}, Age: ${profile.age}`} />
        </>
      )}
    </div>
  )
}
