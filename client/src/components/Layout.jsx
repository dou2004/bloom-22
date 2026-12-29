import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import { BarChart3, LogOut, BookOpen, CalendarDays, Flower2, House, MessageCircle, Moon, Repeat, Settings, Sun, Target } from 'lucide-react'

export const pages = [
  { to: '/', label: 'Accueil', icon: House },
  { to: '/companion', label: 'Compagnon IA', icon: MessageCircle },
  { to: '/goals', label: 'Objectifs', icon: Target },
  { to: '/planner', label: 'Planning', icon: CalendarDays },
  { to: '/journal', label: 'Journal', icon: BookOpen },
  { to: '/habits', label: 'Habitudes', icon: Repeat },
  { to: '/analytics', label: 'Analyses', icon: BarChart3 },
  { to: '/settings', label: 'Réglages', icon: Settings },
]

function initialDark() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
  } catch { /* stockage indisponible */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export default function Layout() {
  const { logout } = useAuth()
  const [dark, setDark] = useState(initialDark)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const toggle = () => {
    setDark(!dark)
    try { localStorage.setItem('theme', dark ? 'light' : 'dark') } catch { /* ignore */ }
  }

  return (
    <div className="min-h-dvh md:flex">
      <aside className="border-b border-line bg-surface p-3 md:sticky md:top-0 md:h-dvh md:w-56 md:shrink-0 md:border-r md:border-b-0">
        <div className="flex items-center justify-between px-2 py-1">
          <span className="flex items-center gap-2 font-display text-xl"><Flower2 className="text-link" /> Bloom 22</span>
          <button type="button" onClick={toggle} aria-label={dark ? 'Mode clair' : 'Mode sombre'} className="rounded-lg p-2 hover:bg-soft">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <nav className="mt-2 flex gap-1 overflow-x-auto md:mt-6 md:flex-col">
          {pages.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-xl px-3 py-2 font-semibold ${isActive ? 'bg-soft text-link' : 'text-muted hover:bg-soft'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <button type="button" onClick={logout} className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2 font-semibold text-muted hover:bg-soft"><LogOut size={18} /> Se déconnecter</button>
      </aside>
      <main className="mx-auto w-full max-w-6xl min-w-0 p-4 md:p-8"><Outlet /></main>
    </div>
  )
}
