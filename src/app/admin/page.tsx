import { createClient } from '@/utils/supabase/server'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { Activity, ShieldCheck, Users, ArrowRight } from 'lucide-react'

export default async function AdminDashboard() {
  const supabase = await createClient()

  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) redirect('/login')

  let dbUser = await prisma.user.findUnique({ where: { id: user.id } })

  // Auto-upgrade dummy admin for demo (Gracefully Upsert if missing)
  if (dbUser?.role !== 'ADMIN' && user.email === 'bossman99@gmail.com') {
      dbUser = await prisma.user.upsert({
          where: { id: user.id },
          update: { role: 'ADMIN' },
          create: { id: user.id, email: user.email!, role: 'ADMIN' }
      })
  }

  if (dbUser?.role !== 'ADMIN') {
      return (
         <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
            <div className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl text-center max-w-md">
               <ShieldCheck className="w-16 h-16 text-red-500 mx-auto mb-4" />
               <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Access Denied</h1>
               <p className="text-slate-500 dark:text-slate-400 mb-8 font-medium">You do not have the required administrative privileges to view this area.</p>
               <a href="/dashboard" className="px-8 py-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-2xl font-bold hover:bg-red-100 transition-colors inline-block w-full">Return to Dashboard</a>
            </div>
         </div>
      )
  }

  const allUsers = await prisma.user.findMany({
      include: { profile: true },
      orderBy: { createdAt: 'desc' }
  })

  // metrics
  const totalUsers = allUsers.length
  const completedProfiles = allUsers.filter(u => u.profile !== null).length
  const totalCals = allUsers.reduce((sum, u) => sum + (u.profile?.calories || 0), 0)

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Command Center</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Manage users and system metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
           <div>
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Total Users</h3>
             <p className="text-5xl font-black text-slate-900 dark:text-white tracking-tight">{totalUsers}</p>
           </div>
           <div className="p-4 bg-primary-100 dark:bg-primary-900/30 rounded-2xl">
             <Users className="w-8 h-8 text-primary-600 dark:text-primary-400" />
           </div>
        </div>
        <div className="p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
           <div>
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Profiles Built</h3>
             <p className="text-5xl font-black text-rose-500 tracking-tight">{completedProfiles}</p>
           </div>
           <div className="p-4 bg-rose-100 dark:bg-rose-900/30 rounded-2xl">
             <Activity className="w-8 h-8 text-rose-600 dark:text-rose-400" />
           </div>
        </div>
        <div className="p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
           <div>
             <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Total Diet Cals</h3>
             <p className="text-5xl font-black text-amber-500 tracking-tight">{totalCals}</p>
           </div>
           <div className="p-4 bg-amber-100 dark:bg-amber-900/30 rounded-2xl">
             <ShieldCheck className="w-8 h-8 text-amber-600 dark:text-amber-400" />
           </div>
        </div>
      </div>

      <div className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
         <h2 className="text-2xl font-black mb-8 tracking-tight">Recent Signups</h2>
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-400 tracking-wider uppercase">
                     <th className="pb-4 px-4 whitespace-nowrap">Email</th>
                     <th className="pb-4 px-4 whitespace-nowrap">Role</th>
                     <th className="pb-4 px-4 whitespace-nowrap">Goal</th>
                     <th className="pb-4 px-4 whitespace-nowrap">Diet Setup</th>
                     <th className="pb-4 px-4 text-right whitespace-nowrap">Joined</th>
                  </tr>
               </thead>
               <tbody>
                  {allUsers.map((u) => (
                    <tr key={u.id} className="border-b border-slate-50 border-dashed dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                       <td className="py-5 px-4 font-bold text-slate-900 dark:text-white">{u.email}</td>
                       <td className="py-5 px-4">
                         <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg text-xs font-black uppercase tracking-wider">{u.role}</span>
                       </td>
                       <td className="py-5 px-4 font-bold capitalize text-primary-600 dark:text-primary-400">{u.profile?.goal?.replace('_', ' ').toLowerCase() || '-'}</td>
                       <td className="py-5 px-4">
                         {u.profile ? (
                            <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-lg text-xs font-black uppercase tracking-wider border border-emerald-100 dark:border-emerald-800/30">Completed</span>
                         ) : (
                            <span className="px-3 py-1 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg text-xs font-black uppercase tracking-wider border border-amber-100 dark:border-amber-800/30">Pending</span>
                         )}
                       </td>
                       <td className="py-5 px-4 text-right text-sm font-medium text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  )
}
