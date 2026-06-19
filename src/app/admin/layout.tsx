import Link from 'next/link'
import { Activity, ShieldCheck, Users } from 'lucide-react'
import { logout } from '@/app/auth/actions'
import { ThemeToggle } from '@/components/theme-toggle'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row transition-colors duration-300">
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 min-h-screen p-4 flex flex-col justify-between hidden md:flex">
        <div>
          <Link href="/admin" className="mb-8 flex items-center gap-2 group px-2 text-decoration-none">
            <div className="p-2 bg-gradient-to-br from-rose-500 to-rose-700 rounded-xl group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight text-white">Diet<span className="text-rose-500">Admin</span></span>
          </Link>

          <nav className="space-y-3 mt-10">
            <Link href="/admin" className="flex items-center gap-3 px-4 py-3 bg-white/10 text-white rounded-xl font-bold transition-colors">
              <Activity className="w-5 h-5" /> Dashboard
            </Link>
            <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-white/5 hover:text-white rounded-xl font-bold transition-colors">
              <Users className="w-5 h-5" /> User Base
            </Link>
          </nav>
        </div>

        <form action={logout}>
          <button className="flex items-center justify-start gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 rounded-xl font-bold transition-colors cursor-pointer text-left">
             Sign Out
          </button>
        </form>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-y-auto w-full">
        <header className="h-20 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10 shrink-0">
           <Link href="/dashboard" className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
             &larr; Exit Admin
           </Link>
           <ThemeToggle />
        </header>
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
