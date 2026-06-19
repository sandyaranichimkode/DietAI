import Link from 'next/link'
import { Activity, LayoutDashboard, User } from 'lucide-react'
import { logout } from '@/app/auth/actions'
import { ThemeToggle } from '@/components/theme-toggle'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row transition-colors duration-300">
      <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 min-h-screen p-4 flex flex-col justify-between hidden md:flex">
        <div>
          <Link href="/dashboard" className="mb-8 flex items-center gap-2 group px-2 text-decoration-none">
            <div className="p-2 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">DietAI</span>
          </Link>

          <nav className="space-y-3 mt-10">
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-xl font-bold transition-colors">
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </Link>
            <Link href="/dashboard/profile" className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white rounded-xl font-bold transition-colors">
              <User className="w-5 h-5" /> Profile Settings
            </Link>
          </nav>
        </div>

        <form action={logout}>
          <button className="flex items-center justify-start gap-3 px-4 py-3 w-full text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl font-bold transition-colors cursor-pointer text-left">
             Sign Out
          </button>
        </form>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-y-auto w-full">
        <header className="h-20 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex items-center justify-end px-8 sticky top-0 z-10 shrink-0">
           <ThemeToggle />
        </header>
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
