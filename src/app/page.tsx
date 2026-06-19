import Link from 'next/link'
import { Activity, Apple, ArrowRight, HeartPulse, Sparkles, ScanLine, Brain, Dumbbell } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary-500/30 overflow-x-hidden relative">
      <header className="glass-header">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="p-2.5 bg-gradient-to-br from-primary-400 to-primary-700 rounded-2xl shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-all">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-300 dark:to-primary-500">DietAI</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-semibold text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-400 transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="text-sm font-bold bg-gradient-to-r from-primary-500 to-primary-700 text-white px-6 py-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary-500/20">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 pt-28 pb-24 relative">
        {/* Abstract Background flares */}
        <div className="absolute top-1/4 left-[30%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/15 mix-blend-multiply dark:mix-blend-screen rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="absolute top-1/3 left-[70%] -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-500/15 mix-blend-multiply dark:mix-blend-screen rounded-full blur-[120px] -z-10"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-400/10 mix-blend-multiply dark:mix-blend-screen rounded-full blur-[100px] -z-10"></div>
        
        <div className="max-w-5xl mx-auto text-center space-y-10 relative z-10">
          
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-primary-200/50 dark:border-primary-800/50 shadow-sm text-primary-700 dark:text-primary-300 text-sm font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" />
            AI-Powered Health Revolution
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 dark:text-white leading-[1.05] drop-shadow-sm">
            Your Personal <br className="hidden md:block"/> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-teal-500 to-cyan-400">
              AI Dietician
            </span> <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-purple-600">& Health Coach</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed">
            Stop guessing your macros. Get AI-generated meal plans, vision-powered food scanning, real-time health monitoring, and automated workout suggestions — all in one platform.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <Link href="/register" className="w-full sm:w-auto px-10 py-4.5 bg-gradient-to-r from-primary-500 via-teal-500 to-primary-600 text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-primary-500/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
              Start Your Journey <ArrowRight className="w-6 h-6" />
            </Link>
            <Link href="/login" className="w-full sm:w-auto px-10 py-4.5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl font-bold text-lg border-2 border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-400 hover:text-primary-600 transition-all shadow-md">
              Login to Dashboard
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-28 text-left">
            <div className="group p-8 rounded-[2rem] bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-800/60 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all glow-teal">
              <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-300 dark:from-primary-900/50 dark:to-primary-700/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Brain className="w-7 h-7 text-primary-700 dark:text-primary-300" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">AI Diet Engine</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">Gemini AI generates personalized meal plans tailored to your BMI, medical conditions, and dietary preferences.</p>
            </div>
            
            <div className="group p-8 rounded-[2rem] bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-800/60 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-100 to-violet-300 dark:from-violet-900/50 dark:to-violet-700/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ScanLine className="w-7 h-7 text-violet-700 dark:text-violet-300" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">Food Vision Scanner</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">Snap a photo of your meal or scan any barcode — AI instantly estimates calories, protein, carbs, and fats.</p>
            </div>
            
            <div className="group p-8 rounded-[2rem] bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border border-slate-200/60 dark:border-slate-800/60 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all glow-violet">
              <div className="w-14 h-14 bg-gradient-to-br from-rose-100 to-rose-300 dark:from-rose-900/50 dark:to-rose-700/50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <HeartPulse className="w-7 h-7 text-rose-700 dark:text-rose-300" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">Health Monitoring</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">Track vitals, blood pressure, heart rate, sleep, and water intake with real-time medical flag detection.</p>
            </div>
          </div>

          {/* Extra row with more features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <div className="group p-8 rounded-[2rem] bg-gradient-to-br from-primary-500/5 to-teal-500/5 dark:from-primary-900/20 dark:to-teal-900/20 backdrop-blur-xl border border-primary-200/40 dark:border-primary-800/40 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex items-start gap-6">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-200 dark:from-amber-900/50 dark:to-orange-800/50 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Dumbbell className="w-7 h-7 text-orange-700 dark:text-orange-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">AI Workout Plans</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Get personalized exercise routines generated by AI based on your weight goal and body metrics.</p>
              </div>
            </div>
            
            <div className="group p-8 rounded-[2rem] bg-gradient-to-br from-violet-500/5 to-purple-500/5 dark:from-violet-900/20 dark:to-purple-900/20 backdrop-blur-xl border border-violet-200/40 dark:border-violet-800/40 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all flex items-start gap-6">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-200 dark:from-cyan-900/50 dark:to-blue-800/50 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Apple className="w-7 h-7 text-blue-700 dark:text-blue-300" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Automated Email Reports</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Receive beautifully formatted diet plans via email automatically when your profile updates.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/30 dark:border-slate-800/30 py-8 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-500 font-medium">
          Built with <span className="text-primary-500 font-bold">Next.js</span>, <span className="text-violet-500 font-bold">Gemini AI</span>, and <span className="text-cyan-500 font-bold">Supabase</span>
        </p>
      </footer>
    </div>
  )
}
