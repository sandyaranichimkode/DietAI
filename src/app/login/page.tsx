import Link from 'next/link'
import { Activity, Sparkles, LogIn } from 'lucide-react'
import { login } from '@/app/auth/actions'

export default async function LoginPage(props: {
  searchParams: Promise<{ message: string }>
}) {
  const searchParams = await props.searchParams;
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex">
      {/* Left Decoration Panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary-600 via-primary-500 to-indigo-600 p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-white/20 blur-3xl rounded-full"></div>
        <div className="absolute right-0 top-1/4 w-64 h-64 bg-indigo-500/30 blur-3xl rounded-full"></div>
        
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl border border-white/20">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <span className="text-3xl font-black tracking-tight text-white">DietAI</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="text-4xl font-black text-white leading-tight mb-6">Your Personal AI Dietician is Waiting.</h2>
          <p className="text-primary-100 text-lg leading-relaxed font-medium mb-12">
            Sign in to access your customized macro splits, AI-analyzed insights, and dynamic shape predictions. Let's hit that goal today!
          </p>
          <div className="flex items-center gap-4 text-white/80 bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 w-max">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span className="font-semibold tracking-wide">Trusted by 10,000+ members</span>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 relative">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <div className="inline-flex lg:hidden p-3 bg-primary-100 dark:bg-primary-900/30 rounded-2xl mb-6">
               <Activity className="w-8 h-8 text-primary-600 dark:text-primary-400" />
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white mb-2">Welcome Back 🥗</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
              Enter your credentials to securely access your plan.
            </p>
          </div>

          {searchParams?.message && (
             <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl border border-red-100 dark:border-red-900/50 font-bold text-center shadow-sm">
               {searchParams.message}
             </div>
          )}

          <form action={login} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
              <input 
                name="email" 
                type="email" 
                required 
                placeholder="you@example.com"
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Password</label>
              <input 
                name="password" 
                type="password" 
                required 
                placeholder="••••••••"
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-500/10 transition-all font-medium text-slate-900 dark:text-white placeholder:text-slate-400"
              />
            </div>

            <button type="submit" className="w-full py-4 bg-gradient-to-r from-slate-900 to-slate-800 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 rounded-2xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-[0.98]">
              Sign In <LogIn className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center text-slate-500 dark:text-slate-400 font-medium pt-6">
            Don't have an account yet?{' '}
            <Link href="/register" className="text-primary-600 dark:text-primary-400 font-bold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
