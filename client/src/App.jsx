import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './auth.jsx'
import Layout from './components/Layout.jsx'
import { EmptyState, Skeleton } from './components/ui.jsx'
import Analytics from './pages/Analytics.jsx'
import AuthPage from './pages/AuthPage.jsx'
import Companion from './pages/Companion.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Goals from './pages/Goals.jsx'
import Habits from './pages/Habits.jsx'
import Journal from './pages/Journal.jsx'
import Planner from './pages/Planner.jsx'
import Settings from './pages/Settings.jsx'

const pages = { companion: Companion, goals: Goals, planner: Planner, journal: Journal, habits: Habits, analytics: Analytics, settings: Settings }

export default function App() {
  const { user, loading } = useAuth()
  if (loading) return <Skeleton className="m-8 h-48" />

  return (
    <Routes>
      <Route path="/login" element={<AuthPage key="login" mode="login" />} />
      <Route path="/register" element={<AuthPage key="register" mode="register" />} />
      <Route element={user ? <Layout /> : <Navigate to="/login" replace />}>
        <Route index element={<Dashboard />} />
        {Object.entries(pages).map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
        <Route path="*" element={<EmptyState title="Page introuvable" text="Choisissez une page dans le menu." />} />
      </Route>
    </Routes>
  )
}
