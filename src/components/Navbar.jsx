import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon, GraduationCap, Flame } from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/branches', label: 'Branches' },
  { to: '/revision-hub', label: 'Revision Hub' },
  { to: '/profile', label: 'Profile' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { dark, toggleDark } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 dark:border-ink-700/60 bg-white/80 dark:bg-ink-950/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg text-ink-900 dark:text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-circuit-500 text-white shadow-card">
            <GraduationCap size={20} />
          </span>
          ECET <span className="text-circuit-500">Pathway</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-circuit-500/10 text-circuit-600 dark:text-circuit-400'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-ink-800'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <div className="flex items-center gap-1.5 rounded-full bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-500">
            <Flame size={14} className="fill-amber-500" /> 14 day streak
          </div>
          <button
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100 dark:border-ink-700 dark:text-slate-300 dark:hover:bg-ink-800"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <Link
            to="/profile"
            className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-circuit-500 to-circuit-600 text-sm font-bold text-white shadow-card"
          >
            MA
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button onClick={toggleDark} aria-label="Toggle dark mode" className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-600 dark:border-ink-700 dark:text-slate-300">
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button onClick={() => setOpen(o => !o)} aria-label="Toggle menu" className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-700 dark:border-ink-700 dark:text-slate-200">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-5 py-3 dark:border-ink-700 dark:bg-ink-950 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-circuit-500/10 text-circuit-600' : 'text-slate-700 dark:text-slate-300'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
