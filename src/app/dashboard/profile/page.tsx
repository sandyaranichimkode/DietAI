import { createClient } from '@/utils/supabase/server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, Settings, UserCircle } from 'lucide-react'

export default async function ProfilePage() {
  const supabase = await createClient()

  // Authenticate Request
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) {
    redirect('/login')
  }

  // Fetch Database Profile
  const profile = await prisma.profile.findUnique({
    where: { userId: user.id }
  })

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Profile Settings</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Manage your personal metrics and diet goals.</p>
      </div>

      <div className="p-10 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-200 dark:border-slate-800">
           <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center">
              <UserCircle className="w-10 h-10 text-slate-400" />
           </div>
           <div>
              <h3 className="text-2xl font-bold">{user.email}</h3>
              <p className="text-slate-500 dark:text-slate-400">Account Active</p>
           </div>
        </div>

        {profile ? (
           <div className="space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 <div>
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-1">Age</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white">{profile.age} <span className="text-sm text-slate-400">yrs</span></span>
                 </div>
                 <div>
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-1">Gender</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white capitalize">{profile.gender.toLowerCase()}</span>
                 </div>
                 <div>
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-1">Weight</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white">{profile.weight} <span className="text-sm text-slate-400">kg</span></span>
                 </div>
                 <div>
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-1">Height</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white">{profile.height} <span className="text-sm text-slate-400">cm</span></span>
                 </div>
                 <div className="col-span-2">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-1">Diet Focus</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white capitalize">{profile.dietPreference.toLowerCase().replace('_', ' ')}</span>
                 </div>
                 <div className="col-span-2">
                    <span className="text-sm font-bold text-slate-400 uppercase tracking-widest block mb-1">Goal</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white capitalize">{profile.goal.toLowerCase().replace('_', ' ')}</span>
                 </div>
              </div>

              <div className="pt-8 flex justify-end">
                 <Link href="/dashboard/profile/setup" className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2">
                   <Settings className="w-5 h-5" /> Recalculate Metrics
                 </Link>
              </div>
           </div>
        ) : (
           <div className="text-center py-8">
              <p className="text-slate-500 font-medium mb-4">You haven't completed your profile yet.</p>
              <Link href="/dashboard/profile/setup" className="inline-flex items-center gap-2 text-primary-500 font-bold hover:text-primary-600 border border-primary-500/20 px-6 py-3 rounded-xl bg-primary-50 dark:bg-primary-900/20">
                Setup Profile Now <ArrowRight className="w-5 h-5" />
              </Link>
           </div>
        )}
      </div>
    </div>
  )
}
