import { BarChart3, Home, Plus } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { to: '/', label: '首页', icon: Home },
  { to: '/stats', label: '统计', icon: BarChart3 },
]

export function AppLayout() {
  return (
    <div className="min-h-screen bg-[#f6f7f2] text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col border-x border-slate-200 bg-white shadow-sm">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-emerald-700">轻量记账</p>
              <h1 className="text-xl font-semibold text-slate-950">我的账本</h1>
            </div>
            <NavLink
              to="/transactions/new"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-950 px-3 text-sm font-medium text-white hover:bg-slate-800"
            >
              <Plus size={18} />
              记一笔
            </NavLink>
          </div>
        </header>

        <main className="flex-1 px-4 py-5 pb-24">
          <Outlet />
        </main>

        <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 backdrop-blur sm:absolute">
          <div className="mx-auto grid max-w-3xl grid-cols-2">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    [
                      'flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium',
                      isActive ? 'text-emerald-700' : 'text-slate-500',
                    ].join(' ')
                  }
                >
                  <Icon size={20} />
                  {item.label}
                </NavLink>
              )
            })}
          </div>
        </nav>
      </div>
    </div>
  )
}
