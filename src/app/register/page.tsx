import Link from 'next/link'
import { Activity, Apple, ArrowRight } from 'lucide-react'
import { signup } from '@/app/auth/actions'

export default async function RegisterPage(props: {
  searchParams: Promise<{ message: string }>
}) {
  const searchParams = await props.searchParams;
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-row-reverse">
      {/* Right Decoration Panel */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-bl from-slate-900 via-slate-800 to-black p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/bg-noise.png')] opacity-20"></div>
        <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-primary-500/20 blur-[100px] rounded-full mix-blend-screen"></div>
        <div className="absolute left-0 bottom-0 w-[500px] h-[500px] bg-indigo-500/20 blur-[100px] rounded-full mix-blend-screen"></div>
        
        <div className="relative z-10 flex justify-end">
          <Link href="/" className="flex items-center gap-3 group">
             <span className="text-3xl font-black tracking-tight text-white">DietAI</span>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10">
              <Activity className="w-8 h-8 text-primary-400" />
            </div>
          </Link>
        </div>

        <div className="relative z-10 max-w-md ml-auto text-right">
          <h2 className="text-4xl font-black text-white leading-tight mb-6">Build the body you deserve.</h2>
          <p className="text-slate-400 text-lg leading-relaxed font-medium mb-12">
            No fads. No guessing. Just pure scientific algorithms matched with Claude AI to generate exactly what your body needs to thrive.
          </p>
          <div className="flex items-center justify-end gap-4 text-white/80 bg-white/5 backdrop-blur-sm p-4 rounded-2xl border border-white/10 w-max ml-auto">
            <Apple className="w-5 h-5 text-primary-400" />
            <span className="font-semibold tracking-wide">100% Customized Meals</span>
          </div>
        </div>
      </div>

      {/* Left Form Panel */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 sm:p-12 relative bg-white dark:bg-slate-950">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <div className="inline-flex lg:hidden p-3 bg-slate-900 dark:bg-white rounded-2xl mb-6">
               <Activity className="w-8 h-8 text-white dark:text-slate-900" />
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white mb-2">Create Account ⚡</h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">
              Start your intelligent health journey today.
            </p>
          </div>

          {searchParams?.message && (
             <div className="p-4 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-2xl border border-orange-100 dark:border-orange-900/50 font-bold text-center shadow-sm">
               {searchParams.message}
             </div>
          )}

          <form action={signup} className="space-y-6">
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
              <p className="text-xs font-bold text-slate-400 ml-1 mt-2">Must be at least 6 characters long.</p>
            </div>

            <button type="submit" className="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:from-primary-600 hover:to-primary-700 hover:shadow-lg transition-all active:scale-[0.98] shadow-primary-500/25">
              Sign Up Fast <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center text-slate-500 dark:text-slate-400 font-medium pt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-slate-900 dark:text-white font-bold hover:underline">
              Log in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
